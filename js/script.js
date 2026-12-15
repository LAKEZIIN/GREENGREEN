// Autenticação Supabase opcional. A vitrine e a sacola continuam funcionando sem login.
(() => {
  const $ = (id) => document.getElementById(id);
  const MIN_PASSWORD = 8;
  const SUPABASE_URL = "https://cjsfyxawmvqdfndtuhqj.supabase.co";
  // Chave publishable/anon: nunca substitua por service_role ou outra chave secreta.
  const SUPABASE_ANON_KEY = "sb_publishable_fYauHdvfD9tdR48rls_lag_5y-LnS_M";
  const dlg = $("account");
  if (!dlg) return;

  let db = null;
  try {
    if (window.supabase && typeof window.supabase.createClient === "function") {
      db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
  } catch (error) { console.error("Não foi possível inicializar o Supabase.", error); }

  function showMsg(text, type = "", id = "msg") {
    const el = $(id); if (!el) return;
    el.textContent = text; el.className = "msg" + (type ? " " + type : "");
  }
  function translateError(message) {
    const m = String(message || "").toLowerCase();
    if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
    if (m.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar (verifique também o spam).";
    if (m.includes("already registered") || m.includes("already been registered")) return "Esse e-mail já possui uma conta. Use a aba Entrar.";
    if (m.includes("password should be at least")) return `A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`;
    if (m.includes("rate limit") || m.includes("too many")) return "Muitas tentativas. Aguarde alguns minutos e tente novamente.";
    if (m.includes("invalid email") || m.includes("unable to validate email")) return "Digite um e-mail válido.";
    return "Não foi possível concluir. Revise os dados e tente novamente.";
  }

  let mode = "login";
  let recovering = false;
  function setMode(next) {
    mode = next;
    const signup = mode === "signup";
    $("tab-login").setAttribute("aria-selected", String(!signup));
    $("tab-signup").setAttribute("aria-selected", String(signup));
    $("tab-login").tabIndex = signup ? -1 : 0;
    $("tab-signup").tabIndex = signup ? 0 : -1;
    $("panel").setAttribute("aria-labelledby", signup ? "tab-signup" : "tab-login");
    $("confirm-wrap").hidden = !signup;
    $("terms-wrap").hidden = !signup;
    $("forgot").hidden = signup;
    $("submit").textContent = signup ? "Criar conta" : "Entrar";
    $("password").autocomplete = signup ? "new-password" : "current-password";
    showMsg("");
  }
  function render(session) {
    const logged = !!session;
    $("reset").hidden = !recovering;
    $("auth").hidden = logged || recovering;
    $("logged").hidden = !logged || recovering;
    $("dot").hidden = !logged;
    $("btn-account").setAttribute("aria-label", logged ? "Minha conta (logado)" : "Minha conta");
    if (logged) $("user-email").textContent = session.user.email || "";
    $("password").value = "";
    $("confirm").value = "";
  }

  $("tab-login").addEventListener("click", () => setMode("login"));
  $("tab-signup").addEventListener("click", () => setMode("signup"));
  $("tabs").addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault(); const next = event.key === "ArrowLeft" || event.key === "Home" ? "login" : "signup";
    setMode(next); $(next === "signup" ? "tab-signup" : "tab-login").focus();
  });

  $("form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!db) return showMsg("Login indisponível no momento. Verifique a conexão com o Supabase.", "error");
    const email = $("email").value.trim(); const password = $("password").value;
    if (!email || !password) return showMsg("Preencha e-mail e senha.", "error");
    if (mode === "signup") {
      if (password.length < MIN_PASSWORD) return showMsg(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`, "error");
      if (password !== $("confirm").value) return showMsg("As senhas não são iguais.", "error");
      if (!$("accept-terms").checked) return showMsg("É necessário aceitar os termos de uso e a política de privacidade.", "error");
    }
    $("submit").disabled = true; showMsg("Aguarde...");
    try {
      if (mode === "signup") {
        const { data, error } = await db.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + window.location.pathname } });
        if (error) throw error;
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          return showMsg("Esse e-mail já possui uma conta. Use a aba Entrar.", "error");
        }
        showMsg(data.session ? "Conta criada com sucesso." : "Conta criada! Enviamos um link de confirmação para seu e-mail.", "ok");
      } else {
        const { error } = await db.auth.signInWithPassword({ email, password }); if (error) throw error;
        showMsg("Login realizado.", "ok");
      }
    } catch (error) { showMsg(translateError(error.message), "error"); }
    finally { $("submit").disabled = false; }
  });

  $("forgot").addEventListener("click", async () => {
    if (!db) return showMsg("Recuperação de senha indisponível sem conexão com o Supabase.", "error");
    const email = $("email").value.trim();
    if (!email) { $("email").focus(); return showMsg("Digite seu e-mail antes de solicitar a recuperação.", "error"); }
    $("forgot").disabled = true; showMsg("Aguarde...");
    try {
      const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname });
      if (error) throw error;
      showMsg("Se esse e-mail tiver uma conta, enviaremos um link para redefinir a senha.", "ok");
    } catch (error) { showMsg(translateError(error.message), "error"); }
    finally { $("forgot").disabled = false; }
  });

  $("reset-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!db) return showMsg("Recuperação de senha indisponível.", "error", "reset-msg");
    const password = $("new-password").value;
    if (password.length < MIN_PASSWORD) return showMsg(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`, "error", "reset-msg");
    if (password !== $("new-confirm").value) return showMsg("As senhas não são iguais.", "error", "reset-msg");
    $("reset-submit").disabled = true; showMsg("Aguarde...", "", "reset-msg");
    try {
      const { error } = await db.auth.updateUser({ password }); if (error) throw error;
      recovering = false; $("new-password").value = ""; $("new-confirm").value = "";
      const { data } = await db.auth.getSession(); render(data.session); showMsg("Senha atualizada.", "ok", "reset-msg");
    } catch (error) { showMsg(translateError(error.message), "error", "reset-msg"); }
    finally { $("reset-submit").disabled = false; }
  });

  $("logout").addEventListener("click", async () => { if (db) await db.auth.signOut(); });
  if (!db) {
    $("msg").textContent = "A autenticação precisa de uma conexão válida com o Supabase.";
  } else {
    db.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") { recovering = true; if (!dlg.open) dlg.showModal(); }
      if (event === "SIGNED_OUT") recovering = false;
      render(session);
    });
    db.auth.getSession().then(({ data }) => render(data.session)).catch(() => render(null));
  }
  setMode("login");
})();

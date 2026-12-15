// Dados do projeto Supabase (chave PÚBLICA publishable/anon; nunca use a secret/service_role aqui)
const SUPABASE_URL = "https://cjsfyxawmvqdfndtuhqj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_fYauHdvfD9tdR48rls_lag_5y-LnS_M";
const MIN_PASSWORD = 8;

const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const $ = (id) => document.getElementById(id);

/* ---------- Cabeçalho ---------- */
// Abas (o conteúdo ainda é "Em breve")
document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach((b) => b.removeAttribute("aria-current"));
    btn.setAttribute("aria-current", "true");
  });
});

// Pesquisa
function setSearch(open) {
  $("search").hidden = !open;
  $("btn-search").setAttribute("aria-expanded", String(open));
  if (open) $("search-input").focus();
  else $("search-note").hidden = true;
}
$("btn-search").addEventListener("click", () => setSearch($("search").hidden));
$("search").addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setSearch(false);
    $("btn-search").focus();
  }
});
$("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("search-note").hidden = false;
});

// Conta (modal)
const dlg = $("account");
$("btn-account").addEventListener("click", () => dlg.showModal());
$("close").addEventListener("click", () => dlg.close());

// Fecha ao clicar FORA da caixa (e não no padding interno).
// Só fecha se o clique começou e terminou fora, para não fechar ao selecionar texto arrastando.
let pressedOutside = false;
function isOutside(e) {
  const r = dlg.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
}
dlg.addEventListener("mousedown", (e) => { pressedOutside = isOutside(e); });
dlg.addEventListener("click", (e) => {
  if (pressedOutside && isOutside(e)) dlg.close();
  pressedOutside = false;
});

/* ---------- Mensagens e erros ---------- */
function showMsg(text, type, id = "msg") {
  const el = $(id);
  el.textContent = text;
  el.className = "msg" + (type ? " " + type : "");
}

function translateError(message) {
  const m = (message || "").toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (m.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar (veja sua caixa de entrada e o spam).";
  if (m.includes("already registered") || m.includes("already been registered")) return "Esse e-mail já tem uma conta. Use a aba Entrar.";
  if (m.includes("password should be at least")) return `A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`;
  if (m.includes("different from the old password")) return "A nova senha precisa ser diferente da atual.";
  if (m.includes("rate limit") || m.includes("too many")) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  if (m.includes("invalid email") || m.includes("unable to validate email")) return "Digite um e-mail válido.";
  return "Algo deu errado: " + message;
}

/* ---------- Login / cadastro ---------- */
let mode = "login"; // "login" ou "signup"
let recovering = false; // true quando o usuário chegou pelo link de redefinir senha

function setMode(next) {
  mode = next;
  const signup = mode === "signup";
  const active = signup ? "tab-signup" : "tab-login";

  $("tab-login").setAttribute("aria-selected", String(!signup));
  $("tab-signup").setAttribute("aria-selected", String(signup));
  $("tab-login").tabIndex = signup ? -1 : 0;
  $("tab-signup").tabIndex = signup ? 0 : -1;
  $("panel").setAttribute("aria-labelledby", active);

  $("confirm-wrap").hidden = !signup;
  $("forgot").hidden = signup;
  $("submit").textContent = signup ? "Criar conta" : "Entrar";
  $("password").autocomplete = signup ? "new-password" : "current-password";
  showMsg("");
}

// Navegação por setas entre as abas (padrão de acessibilidade)
$("tabs").addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
  e.preventDefault();
  const next = e.key === "ArrowLeft" || e.key === "Home" ? "login" : "signup";
  setMode(next);
  $(next === "signup" ? "tab-signup" : "tab-login").focus();
});

function render(session) {
  const logged = !!session;
  $("reset").hidden = !recovering;
  $("auth").hidden = logged || recovering;
  $("logged").hidden = !logged || recovering;
  $("dot").hidden = !logged;
  $("btn-account").setAttribute("aria-label", logged ? "Minha conta (logado)" : "Minha conta");
  if (logged) $("user-email").textContent = session.user.email;

  // Não deixa senhas nos campos depois de entrar ou sair
  $("password").value = "";
  $("confirm").value = "";
}

$("tab-login").addEventListener("click", () => setMode("login"));
$("tab-signup").addEventListener("click", () => setMode("signup"));

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;

  if (!email || !password) return showMsg("Preencha e-mail e senha.", "error");
  if (mode === "signup") {
    if (password.length < MIN_PASSWORD) return showMsg(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`, "error");
    if (password !== $("confirm").value) return showMsg("As senhas não são iguais.", "error");
  }

  $("submit").disabled = true;
  showMsg("Aguarde...");

  try {
    if (mode === "signup") {
      const { data, error } = await db.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + window.location.pathname }
      });
      if (error) throw error;

      // Com confirmação de e-mail ativa, e-mail já cadastrado não gera erro:
      // o Supabase devolve um usuário "falso" com a lista de identities vazia.
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        return showMsg("Esse e-mail já tem uma conta. Use a aba Entrar.", "error");
      }

      if (data.session) {
        showMsg("");
      } else {
        showMsg("Conta criada! Enviamos um link de confirmação para o seu e-mail.", "ok");
      }
    } else {
      const { error } = await db.auth.signInWithPassword({ email, password });
      if (error) throw error;
      showMsg("");
    }
  } catch (err) {
    showMsg(translateError(err.message), "error");
  } finally {
    $("submit").disabled = false;
  }
});

/* ---------- Esqueci minha senha ---------- */
$("forgot").addEventListener("click", async () => {
  const email = $("email").value.trim();
  if (!email) {
    $("email").focus();
    return showMsg("Digite seu e-mail acima e clique em \"Esqueci minha senha\".", "error");
  }
  $("forgot").disabled = true;
  showMsg("Aguarde...");
  try {
    const { error } = await db.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + window.location.pathname
    });
    if (error) throw error;
    showMsg("Se esse e-mail tiver uma conta, enviamos um link para redefinir a senha.", "ok");
  } catch (err) {
    showMsg(translateError(err.message), "error");
  } finally {
    $("forgot").disabled = false;
  }
});

// Formulário para definir a nova senha (aparece ao abrir o link do e-mail)
$("reset-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const pass = $("new-password").value;
  if (pass.length < MIN_PASSWORD) return showMsg(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`, "error", "reset-msg");
  if (pass !== $("new-confirm").value) return showMsg("As senhas não são iguais.", "error", "reset-msg");

  $("reset-submit").disabled = true;
  showMsg("Aguarde...", "", "reset-msg");
  try {
    const { error } = await db.auth.updateUser({ password: pass });
    if (error) throw error;
    recovering = false;
    $("new-password").value = "";
    $("new-confirm").value = "";
    showMsg("", "", "reset-msg");
    const { data } = await db.auth.getSession();
    render(data.session);
  } catch (err) {
    showMsg(translateError(err.message), "error", "reset-msg");
  } finally {
    $("reset-submit").disabled = false;
  }
});

/* ---------- Sair ---------- */
$("logout").addEventListener("click", async () => {
  await db.auth.signOut();
});

/* ---------- Sessão ---------- */
// Atualiza a tela quando o usuário entra, sai ou volta com a sessão salva
db.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY") {
    recovering = true;
    if (!dlg.open) dlg.showModal();
  }
  if (event === "SIGNED_OUT") recovering = false;
  render(session);
});
db.auth.getSession().then(({ data }) => render(data.session));

setMode("login");

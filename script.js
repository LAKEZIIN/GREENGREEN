// 1) COLE AQUI os dados do seu projeto (Supabase > Project Settings > API)
const SUPABASE_URL = "COLE_AQUI_A_PROJECT_URL";
const SUPABASE_ANON_KEY = "COLE_AQUI_A_CHAVE_PUBLISHABLE"; // chave PÚBLICA (publishable/anon). Nunca use a secret/service_role aqui.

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
$("btn-search").addEventListener("click", () => {
  const box = $("search");
  const open = box.hidden;
  box.hidden = !open;
  $("btn-search").setAttribute("aria-expanded", String(open));
  if (open) $("search-input").focus();
});
$("search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("search-note").hidden = false;
});

// Conta
const dlg = $("account");
$("btn-account").addEventListener("click", () => dlg.showModal());
$("close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

/* ---------- Login / cadastro ---------- */
let mode = "login"; // "login" ou "signup"

function setMode(next) {
  mode = next;
  const signup = mode === "signup";
  $("tab-login").setAttribute("aria-selected", String(!signup));
  $("tab-signup").setAttribute("aria-selected", String(signup));
  $("confirm-wrap").hidden = !signup;
  $("submit").textContent = signup ? "Criar conta" : "Entrar";
  $("password").autocomplete = signup ? "new-password" : "current-password";
  showMsg("");
}

function showMsg(text, type) {
  const el = $("msg");
  el.textContent = text;
  el.className = "msg" + (type ? " " + type : "");
}

function translateError(message) {
  const m = (message || "").toLowerCase();
  if (m.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
  if (m.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar (veja sua caixa de entrada e o spam).";
  if (m.includes("already registered") || m.includes("already been registered")) return "Esse e-mail já tem uma conta. Use a aba Entrar.";
  if (m.includes("password should be at least")) return "A senha precisa ter pelo menos 8 caracteres.";
  if (m.includes("rate limit")) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  if (m.includes("invalid email") || m.includes("unable to validate email")) return "Digite um e-mail válido.";
  return "Algo deu errado: " + message;
}

function render(session) {
  const logged = !!session;
  $("auth").hidden = logged;
  $("logged").hidden = !logged;
  $("dot").hidden = !logged;
  $("btn-account").setAttribute("aria-label", logged ? "Minha conta (logado)" : "Minha conta");
  if (logged) $("user-email").textContent = session.user.email;
}

$("tab-login").addEventListener("click", () => setMode("login"));
$("tab-signup").addEventListener("click", () => setMode("signup"));

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;

  if (!email || !password) return showMsg("Preencha e-mail e senha.", "error");
  if (mode === "signup") {
    if (password.length < 8) return showMsg("A senha precisa ter pelo menos 8 caracteres.", "error");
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

$("logout").addEventListener("click", async () => {
  await db.auth.signOut();
});

// Atualiza a tela quando o usuário entra, sai ou volta com a sessão salva
db.auth.onAuthStateChange((_event, session) => render(session));
db.auth.getSession().then(({ data }) => render(data.session));

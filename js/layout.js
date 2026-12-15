// Estrutura compartilhada: cabeçalho, rodapé e janela de conta.
(() => {
  const cfg = window.GG_CONFIG || {};
  const store = cfg.storeName || "GREENGREEN";
  const page = document.body.dataset.page || "home";
  const safe = (value) => String(value || "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const social = [
    ["Instagram", cfg.instagramUrl], ["TikTok", cfg.tiktokUrl],
    ["Facebook", cfg.facebookUrl], ["YouTube", cfg.youtubeUrl]
  ].filter(([, url]) => /^https:\/\//i.test(url || ""));
  const legalData = [cfg.legalName, cfg.cnpj ? `CNPJ ${cfg.cnpj}` : "", cfg.address]
    .filter(Boolean).map(safe).join(" · ");
  const contact = cfg.contactEmail
    ? `<a href="mailto:${safe(cfg.contactEmail)}">${safe(cfg.contactEmail)}</a>`
    : "Canal de atendimento a cadastrar";

  const header = `
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header>
    <div class="bar">
      <a class="logo" href="index.html" aria-label="${safe(store)}, página inicial">${safe(store)}</a>
      <nav aria-label="Categorias">
        <ul>
          <li><a href="ofertas.html" data-page="ofertas">Ofertas</a></li>
          <li><a href="lancamento.html" data-page="lancamento">Lançamento</a></li>
          <li><a href="feminino.html" data-page="feminino">Feminino</a></li>
          <li><a href="masculino.html" data-page="masculino">Masculino</a></li>
          <li><a href="infantil.html" data-page="infantil">Infantil</a></li>
        </ul>
      </nav>
      <form class="sbox" id="search-form" role="search" action="index.html" method="get">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="search-input" name="q" type="search" placeholder="Buscar" aria-label="Pesquisar produtos" autocomplete="off">
      </form>
      <div class="icons">
        <a class="icon-btn" id="btn-wish" href="desejos.html" aria-label="Lista de desejos">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>
          <span class="count" id="wish-count" hidden></span>
        </a>
        <a class="icon-btn" id="btn-bag" href="sacola.html" aria-label="Sacola">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>
          <span class="count" id="bag-count" hidden></span>
        </a>
        <button class="icon-btn" id="btn-account" type="button" aria-label="Minha conta" aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
          <span class="dot" id="dot" hidden></span>
        </button>
      </div>
    </div>
  </header>`;

  const helpLinks = [
    ["Dúvidas gerais", "duvidas.html"], ["Guia de medidas", "guia-medidas.html"],
    ["Entrega", "entrega.html"], ["Pedidos", "pedidos.html"],
    ["Trocas e devoluções", "trocas-e-devolucoes.html"], ["Pagamento", "pagamento.html"],
    ["Produtos", "produtos-info.html"], ["SAC", "sac.html"]
  ];
  const policyLinks = [
    ["Privacidade", "privacidade.html"], ["Cookies e armazenamento", "cookies.html"],
    ["Termos de uso", "termos.html"], ["Reembolso", "reembolso.html"],
    ["Trocas e devoluções", "trocas-e-devolucoes.html"]
  ];
  const links = (items) => items.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("");
  const footer = `
  <footer>
    <div class="foot">
      <div><h3>Ajuda</h3><ul>${links(helpLinks)}</ul></div>
      <div><h3>Políticas</h3><ul>${links(policyLinks)}</ul></div>
      <div>
        <h3>${safe(store)}</h3>
        <ul><li><a href="sobre.html">Sobre a loja</a></li><li><a href="missao-visao-valores.html">Missão, visão e valores</a></li></ul>
        ${social.length ? `<h3 class="gap">Redes sociais</h3><ul>${social.map(([name, url]) => `<li><a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${name}</a></li>`).join("")}</ul>` : ""}
      </div>
    </div>
    <div class="legal">
      <p>© ${new Date().getFullYear()} ${safe(store)}. Todos os direitos reservados.</p>
      <p>${legalData || "Dados cadastrais do responsável pela loja precisam ser preenchidos antes da publicação."}</p>
      <p>Atendimento: ${contact}</p>
      <p><a href="privacidade.html">Privacidade</a> · <a href="termos.html">Termos de uso</a> · <a href="trocas-e-devolucoes.html">Trocas e devoluções</a></p>
    </div>
  </footer>`;

  const dialog = `
  <dialog id="account" aria-label="Minha conta">
    <button class="icon-btn close" id="close" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <section id="auth">
      <h2>Minha conta</h2><p class="sub">Entre ou crie sua conta ${safe(store)}.</p>
      <div class="tabs" id="tabs" role="tablist" aria-label="Entrar ou criar conta">
        <button type="button" role="tab" id="tab-login" aria-selected="true" aria-controls="panel">Entrar</button>
        <button type="button" role="tab" id="tab-signup" aria-selected="false" aria-controls="panel" tabindex="-1">Criar conta</button>
      </div>
      <div id="panel" role="tabpanel" aria-labelledby="tab-login">
        <form id="form" novalidate>
          <label for="email">E-mail</label><input id="email" type="email" autocomplete="email" required>
          <label for="password">Senha</label><input id="password" type="password" autocomplete="current-password" minlength="8" required>
          <div id="confirm-wrap" hidden><label for="confirm">Repetir senha</label><input id="confirm" type="password" autocomplete="new-password" minlength="8"></div>
          <label class="checkline" id="terms-wrap" hidden><input id="accept-terms" type="checkbox"><span>Li e aceito os <a href="termos.html" target="_blank" rel="noopener">termos de uso</a> e a <a href="privacidade.html" target="_blank" rel="noopener">política de privacidade</a>.</span></label>
          <button class="submit" id="submit" type="submit">Entrar</button>
          <button class="link" id="forgot" type="button">Esqueci minha senha</button>
          <p class="msg" id="msg" role="status" aria-live="polite"></p>
        </form>
      </div>
    </section>
    <section id="logged" hidden><h2>Você está logado</h2><p class="sub">Conectado como <span class="email" id="user-email"></span></p><p class="sub">Sua sacola e sua lista de desejos ficam salvas neste navegador.</p><button class="ghost" id="logout" type="button">Sair</button></section>
    <section id="reset" hidden><h2>Nova senha</h2><p class="sub">Escolha uma nova senha para sua conta.</p>
      <form id="reset-form" novalidate><label for="new-password">Nova senha</label><input id="new-password" type="password" autocomplete="new-password" minlength="8" required>
      <label for="new-confirm">Repetir nova senha</label><input id="new-confirm" type="password" autocomplete="new-password" minlength="8" required>
      <button class="submit" id="reset-submit" type="submit">Salvar nova senha</button><p class="msg" id="reset-msg" role="status" aria-live="polite"></p></form>
    </section>
  </dialog>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer + dialog);
  const current = document.querySelector(`nav a[data-page="${CSS.escape(page)}"]`);
  if (current) current.setAttribute("aria-current", "page");

  const dlg = document.getElementById("account");
  document.getElementById("btn-account").addEventListener("click", () => dlg.showModal());
  document.getElementById("close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (event) => { if (event.target === dlg) dlg.close(); });

  const searchForm = document.getElementById("search-form");
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = document.getElementById("search-input").value.trim();
    window.location.href = "index.html" + (q ? `?q=${encodeURIComponent(q)}` : "");
  });
  const params = new URLSearchParams(window.location.search);
  const searchInput = document.getElementById("search-input");
  if (params.has("q")) searchInput.value = params.get("q");

  // Atualiza os números da sacola e da lista mesmo em páginas institucionais.
  try {
    const wish = JSON.parse(localStorage.getItem("gg_wish") || "[]");
    const bag = JSON.parse(localStorage.getItem("gg_bag") || "[]");
    const bagCount = bag.reduce((sum, item) => sum + Math.max(0, Number(item.qtd) || 0), 0);
    const wishCount = document.getElementById("wish-count");
    const bagCountEl = document.getElementById("bag-count");
    wishCount.textContent = wish.length; wishCount.hidden = wish.length === 0;
    bagCountEl.textContent = bagCount; bagCountEl.hidden = bagCount === 0;
  } catch {}
})();

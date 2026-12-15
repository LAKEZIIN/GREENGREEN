// Cabeçalho, rodapé e janela de conta compartilhados por todas as páginas.
// Para mudar menu, rodapé ou login, edite SÓ este arquivo.
(() => {
  const header = `<header>
  <div class="bar">
    <a class="logo" href="index.html" aria-label="GREENGREEN, página inicial">GREENGREEN</a>

    <nav aria-label="Categorias">
      <ul>
        <li><a href="ofertas.html" data-page="ofertas">Ofertas</a></li>
        <li><a href="lancamento.html" data-page="lancamento">Lançamento</a></li>
        <li><a href="feminino.html" data-page="feminino">Feminino</a></li>
        <li><a href="masculino.html" data-page="masculino">Masculino</a></li>
        <li><a href="infantil.html" data-page="infantil">Infantil</a></li>
      </ul>
    </nav>

    <form class="sbox" id="search-form" role="search">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input id="search-input" type="search" placeholder="Buscar" aria-label="Pesquisar produtos" autocomplete="off">
    </form>

    <div class="icons">
      <a class="icon-btn" id="btn-wish" href="desejos.html" aria-label="Lista de desejos">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>
        <span class="count" id="wish-count" hidden></span>
      </a>
      <button class="icon-btn" id="btn-bag" type="button" aria-label="Sacola">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/></svg>
        <span class="count" id="bag-count" hidden></span>
      </button>
      <button class="icon-btn" id="btn-account" type="button" aria-label="Minha conta">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>
        <span class="dot" id="dot" hidden></span>
      </button>
    </div>
  </div>
</header>`;
  const footer = `<footer>
  <div class="foot">
    <div>
      <h3>Ajuda</h3>
      <ul>
        <li><a href="#">Dúvidas gerais</a></li><li><a href="#">Guia de medidas</a></li>
        <li><a href="#">Entrega</a></li><li><a href="#">Pedidos</a></li>
        <li><a href="#">Trocas e devoluções</a></li><li><a href="#">Pagamento</a></li>
        <li><a href="#">Produtos</a></li><li><a href="#">SAC</a></li>
      </ul>
    </div>
    <div>
      <h3>Políticas</h3>
      <ul>
        <li><a href="#">Política de privacidade</a></li><li><a href="#">Política de cookies</a></li>
        <li><a href="#">Termos de uso</a></li><li><a href="#">Política de reembolso</a></li>
        <li><a href="#">Política de trocas e devoluções</a></li>
      </ul>
    </div>
    <div>
      <h3>GREENGREEN</h3>
      <ul>
        <li><a href="#">Sobre a GREENGREEN</a></li><li><a href="#">Missão, visão e valores</a></li>
      </ul>
      <h3 class="gap">Redes sociais</h3>
      <ul>
        <li><a href="#">Instagram</a></li><li><a href="#">TikTok</a></li>
        <li><a href="#">Facebook</a></li><li><a href="#">YouTube</a></li>
      </ul>
    </div>
  </div>
  <div class="legal">
    <p>© 2026 GREENGREEN. Todos os direitos reservados.</p>
    <p>[RAZÃO SOCIAL] · CNPJ [00.000.000/0000-00] · [Endereço completo] · [E-mail do SAC]</p>
    <p><a href="#">Política de privacidade</a> · <a href="#">Termos de uso</a></p>
  </div>
</footer>`;
  const dialog = `<dialog id="account" aria-label="Minha conta">
  <button class="icon-btn close" id="close" type="button" aria-label="Fechar">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
  </button>

  <section id="auth">
    <h2>Minha conta</h2>
    <p class="sub">Entre ou crie sua conta GREENGREEN.</p>

    <div class="tabs" id="tabs" role="tablist" aria-label="Entrar ou criar conta">
      <button type="button" role="tab" id="tab-login" aria-selected="true" aria-controls="panel">Entrar</button>
      <button type="button" role="tab" id="tab-signup" aria-selected="false" aria-controls="panel" tabindex="-1">Criar conta</button>
    </div>

    <div id="panel" role="tabpanel" aria-labelledby="tab-login">
      <form id="form" novalidate>
        <label for="email">E-mail</label>
        <input id="email" type="email" autocomplete="email" required>

        <label for="password">Senha</label>
        <input id="password" type="password" autocomplete="current-password" minlength="8" required>

        <div id="confirm-wrap" hidden>
          <label for="confirm">Repetir senha</label>
          <input id="confirm" type="password" autocomplete="new-password" minlength="8">
        </div>

        <button class="submit" id="submit" type="submit">Entrar</button>
        <button class="link" id="forgot" type="button">Esqueci minha senha</button>
        <p class="msg" id="msg" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>

  <section id="logged" hidden>
    <h2>Você está logado</h2>
    <p class="sub">Conectado como <span class="email" id="user-email"></span></p>
    <button class="ghost" id="logout" type="button">Sair</button>
  </section>

  <!-- Aparece ao abrir o link de "Esqueci minha senha" enviado por e-mail -->
  <section id="reset" hidden>
    <h2>Nova senha</h2>
    <p class="sub">Escolha uma nova senha para a sua conta.</p>
    <form id="reset-form" novalidate>
      <label for="new-password">Nova senha</label>
      <input id="new-password" type="password" autocomplete="new-password" minlength="8" required>

      <label for="new-confirm">Repetir nova senha</label>
      <input id="new-confirm" type="password" autocomplete="new-password" minlength="8" required>

      <button class="submit" id="reset-submit" type="submit">Salvar nova senha</button>
      <p class="msg" id="reset-msg" role="status" aria-live="polite"></p>
    </form>
  </section>
</dialog>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer + dialog);

  const link = document.querySelector(`nav a[data-page="${document.body.dataset.page}"]`);
  if (link) link.setAttribute("aria-current", "page");
})();

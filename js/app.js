(async () => {
  const $ = (id) => document.getElementById(id);
  const BRL = (value) => Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const get = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const put = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wishCount = $("wish-count"), bagCount = $("bag-count");
  let wish = get("gg_wish", []);
  let bag = get("gg_bag", []);
  let profile = get("gg_prof", { tags: {}, seen: {} });
  if (!Array.isArray(wish)) wish = [];
  if (!Array.isArray(bag)) bag = [];
  if (!profile || typeof profile !== "object" || Array.isArray(profile)) profile = { tags: {}, seen: {} };
  profile.tags ||= {}; profile.seen ||= {};
  let products = [];
  let query = new URLSearchParams(location.search).get("q") || "";
  const view = document.body.dataset.page || "home";

  try {
    const response = await fetch("produtos/produtos.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    products = Array.isArray(data.produtos) ? data.produtos : [];
    // Produtos de exemplo ou desativados não devem aparecer na loja publicada.
    products = products.filter((p) => p && p.ativo !== false && p.publicado !== false && p.id && p.nome && Number(p.preco) >= 0);
  } catch (error) {
    console.error("Falha ao carregar produtos.", error);
  }
  const activeIds = new Set(products.map((product) => product.id));
  wish = wish.filter((id) => activeIds.has(id));
  bag = bag.filter((item) => item && typeof item === "object" && activeIds.has(item.id));
  put("gg_wish", wish); put("gg_bag", bag);

  const tags = (product) => Array.isArray(product.tags) ? product.tags : [];
  const has = (product, tag) => tags(product).includes(tag);
  const isLaunch = (product) => product.lancamento === true || has(product, "lancamento");
  const isOffer = (product) => (Number(product.precoPromo) > 0 && Number(product.precoPromo) < Number(product.preco)) || product.freteGratis === true;
  const score = (product) => tags(product).reduce((sum, tag) => sum + (Number(profile.tags?.[tag]) || 0), 0)
    + (Number(profile.tags?.[product.categoria]) || 0) + (Number(profile.seen?.[product.id]) || 0) * 3
    + (profile.tamanho && (product.tamanhos || []).includes(profile.tamanho) ? 1 : 0);
  const byScore = (a, b) => score(b) - score(a);
  const adult = (gender) => (list) => list.filter((p) => !has(p, "infantil") && (has(p, gender) || has(p, "unisex"))).sort(byScore);
  const views = {
    home: { title: "Todos os produtos", list: (list) => list.slice().sort(byScore) },
    ofertas: { title: "Ofertas", list: (list) => list.slice().filter(isOffer).sort((a, b) => Number(isOffer(b)) - Number(isOffer(a)) || byScore(a, b)) },
    masculino: { title: "Masculino", list: adult("masculino") },
    feminino: { title: "Feminino", list: adult("feminino") },
    infantil: { title: "Infantil", list: (list) => list.filter((p) => has(p, "infantil")).sort(byScore) },
    desejos: { title: "Lista de desejos", list: (list) => list.filter((p) => wish.includes(p.id)) },
    lancamento: { title: "Lançamento", list: (list) => list.filter(isLaunch).sort(byScore) }
  };
  if (!views[view]) return;

  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
  const card = (product) => {
    const oldPrice = Number(product.preco) || 0;
    const promo = Number(product.precoPromo) > 0 && Number(product.precoPromo) < oldPrice;
    const price = promo ? Number(product.precoPromo) : oldPrice;
    const liked = wish.includes(product.id);
    const photo = Array.isArray(product.fotos) ? product.fotos[0] : "";
    const photoMarkup = photo
      ? `<img src="${esc(photo)}" alt="${esc(product.nome)}" loading="lazy">`
      : `<span class="photo-placeholder" aria-hidden="true">${esc(product.nome)}</span>`;
    return `<article class="card">
      <a href="produto.html?id=${encodeURIComponent(product.id)}" data-id="${esc(product.id)}" aria-label="Ver ${esc(product.nome)}">
        <div class="ph">${photoMarkup}${promo ? `<span class="tag">-${Math.round((1 - price / oldPrice) * 100)}%</span>` : ""}${product.freteGratis ? '<span class="tag tag-secondary">Frete grátis</span>' : ""}</div>
        <h3>${esc(product.nome)}</h3>
        <p class="price">${promo ? `<s>${BRL(oldPrice)}</s> ` : ""}<b>${BRL(price)}</b></p>
        <p class="sub2">${product.freteGratis ? "Frete grátis" : "Consulte entrega no produto"}</p>
      </a>
      <button class="heart" type="button" data-wish="${esc(product.id)}" aria-pressed="${liked}" aria-label="${liked ? "Remover da" : "Salvar na"} lista de desejos">${heart}</button>
    </article>`;
  };

  function updateCounts() {
    if (wishCount) { wishCount.textContent = wish.length; wishCount.hidden = wish.length === 0; }
    const count = bag.reduce((sum, item) => sum + Math.max(0, Number(item.qtd) || 0), 0);
    if (bagCount) { bagCount.textContent = count; bagCount.hidden = count === 0; }
  }
  function render() {
    const grid = $("grid"), empty = $("empty"), title = $("grid-title");
    if (!grid || !empty || !title) return;
    const term = query.trim().toLocaleLowerCase("pt-BR");
    let list = views[view].list(products);
    if (term) list = list.filter((p) => [p.nome, p.descricao, p.categoria, ...tags(p)].join(" ").toLocaleLowerCase("pt-BR").includes(term));
    title.textContent = term ? `Resultados para “${query.trim()}”` : views[view].title;
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    empty.textContent = products.length === 0
      ? "Ainda não há produtos publicados. Cadastre os itens em produtos/produtos.json."
      : (term ? "Nenhum produto encontrado para essa busca." : (view === "desejos" ? "Sua lista de desejos está vazia." : view === "lancamento" ? "Novidades em breve. Volte para conferir os próximos lançamentos." : "Nenhum produto disponível nesta categoria."));
    const hero = $("hero");
    if (hero) hero.hidden = !(view === "home" && !term && hero.dataset.has === "1");
    const recSection = $("rec");
    if (recSection) {
      const recommended = products.slice().sort(byScore).slice(0, 6);
      recSection.hidden = !(view === "home" && !term && recommended.length > 0);
      const recGrid = $("rec-grid"); if (recGrid) recGrid.innerHTML = recommended.map(card).join("");
    }
    grid.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => {
      const placeholder = document.createElement("span");
      placeholder.className = "photo-placeholder"; placeholder.textContent = img.alt || "Imagem indisponível";
      img.replaceWith(placeholder);
    }, { once: true }));
  }

  document.addEventListener("click", (event) => {
    const wishButton = event.target.closest("[data-wish]");
    if (wishButton) {
      const id = wishButton.dataset.wish;
      wish = wish.includes(id) ? wish.filter((item) => item !== id) : [...wish, id];
      put("gg_wish", wish); updateCounts();
      if (view === "desejos") render();
      else document.querySelectorAll(`[data-wish="${CSS.escape(id)}"]`).forEach((button) => {
        const active = wish.includes(id);
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("aria-label", (active ? "Remover da" : "Salvar na") + " lista de desejos");
      });
      return;
    }
    const link = event.target.closest(".card a[data-id]");
    if (link) {
      const product = products.find((item) => item.id === link.dataset.id);
      if (!product) return;
      profile.seen ||= {}; profile.tags ||= {};
      profile.seen[product.id] = (profile.seen[product.id] || 0) + 1;
      [...tags(product), product.categoria].filter(Boolean).forEach((tag) => { profile.tags[tag] = (profile.tags[tag] || 0) + 1; });
      put("gg_prof", profile);
    }
  });

  const input = $("search-input");
  if (input && input.value !== query) input.value = query;
  if (input) input.addEventListener("input", () => {
    query = input.value.trim();
    const url = new URL(location.href);
    if (query) url.searchParams.set("q", query); else url.searchParams.delete("q");
    history.replaceState({}, "", url);
    render();
  });

  // Banner: a lista é gerada localmente ou pela automação do GitHub.
  if ($("hero")) {
    try {
      const response = await fetch("banners/banners.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bannerData = await response.json();
      const files = Array.isArray(bannerData.banners) ? bannerData.banners : [];
      if (files.length) {
        $("slides").innerHTML = files.map((file, index) => `<img src="banners/${encodeURIComponent(file)}" alt="Destaque da loja" ${index ? "" : 'class="on"'}>`).join("");
        $("dots").innerHTML = files.length > 1 ? files.map((_, index) => `<button type="button" aria-label="Mostrar banner ${index + 1}" ${index ? "" : 'aria-current="true"'}></button>`).join("") : "";
        $("hero").dataset.has = "1";
        const images = [...$("slides").children], dots = [...$("dots").children]; let active = 0, timer = null;
        const go = (next) => {
          active = (next + images.length) % images.length;
          images.forEach((image, index) => image.classList.toggle("on", index === active));
          dots.forEach((dot, index) => index === active ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current"));
        };
        const stop = () => { if (timer) clearInterval(timer); timer = null; };
        const start = () => {
          stop();
          if (images.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          timer = setInterval(() => go(active + 1), 5000);
        };
        dots.forEach((dot, index) => dot.addEventListener("click", () => { go(index); start(); }));
        $("hero").addEventListener("mouseenter", stop); $("hero").addEventListener("mouseleave", start); start();
      }
    } catch (error) { console.warn("Banners não disponíveis.", error); }
  }
  updateCounts(); render();
})();

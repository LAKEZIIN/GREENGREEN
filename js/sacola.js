(async () => {
  const $ = (id) => document.getElementById(id);
  const BRL = (value) => Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let bag = read("gg_bag", []);
  if (!Array.isArray(bag)) bag = [];
  let products = [];
  const cfg = window.GG_CONFIG || {};

  async function loadProducts() {
    try {
      const response = await fetch("produtos/produtos.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Não foi possível carregar o catálogo.");
      const data = await response.json();
      products = Array.isArray(data.produtos) ? data.produtos.filter((p) => p.ativo !== false && p.publicado !== false) : [];
    } catch (error) { console.error(error); }
  }
  const priceOf = (p) => Number(p.precoPromo) > 0 && Number(p.precoPromo) < Number(p.preco) ? Number(p.precoPromo) : Number(p.preco || 0);
  const cleanBag = () => {
    bag = bag.filter((item) => item && typeof item === "object" && products.some((p) => p.id === item.id)).map((item) => ({ ...item, qtd: Math.max(1, Math.min(99, Number(item.qtd) || 1)) }));
    write("gg_bag", bag);
  };
  function updateHeader() {
    const count = bag.reduce((sum, item) => sum + item.qtd, 0);
    const el = $("bag-count"); if (el) { el.textContent = count; el.hidden = count === 0; }
  }
  function render() {
    const list = $("bag-items"), empty = $("bag-empty"), content = $("bag-content");
    const rows = bag.map((item, index) => {
      const product = products.find((p) => p.id === item.id); if (!product) return "";
      const unit = priceOf(product);
      const photo = product.fotos?.[0];
      return `<article class="bag-item" data-index="${index}">
        <a class="bag-photo" href="produto.html?id=${encodeURIComponent(product.id)}" aria-label="Ver ${esc(product.nome)}">${photo ? `<img src="${esc(photo)}" alt="${esc(product.nome)}">` : `<span class="photo-placeholder">${esc(product.nome)}</span>`}</a>
        <div class="bag-item-info"><h2><a href="produto.html?id=${encodeURIComponent(product.id)}">${esc(product.nome)}</a></h2>
          <p class="sub2">${item.cor ? `Cor: ${esc(item.cor)} · ` : ""}${item.tam ? `Tamanho: ${esc(item.tam)}` : ""}</p>
          <p class="price"><b>${BRL(unit)}</b></p>
          <div class="quantity" aria-label="Quantidade"><button type="button" data-action="decrease" data-index="${index}" aria-label="Diminuir quantidade">−</button><output>${item.qtd}</output><button type="button" data-action="increase" data-index="${index}" aria-label="Aumentar quantidade">+</button></div>
          <button class="text-button" type="button" data-action="remove" data-index="${index}">Remover</button>
        </div><p class="bag-line-total">${BRL(unit * item.qtd)}</p>
      </article>`;
    }).join("");
    const subtotal = bag.reduce((sum, item) => { const p = products.find((product) => product.id === item.id); return sum + (p ? priceOf(p) * item.qtd : 0); }, 0);
    const qualifies = cfg.freeShippingThreshold != null && subtotal >= Number(cfg.freeShippingThreshold);
    const allFree = bag.length > 0 && bag.every((item) => products.find((p) => p.id === item.id)?.freteGratis === true);
    $("bag-subtotal").textContent = BRL(subtotal);
    $("bag-shipping").textContent = allFree || qualifies ? "Grátis" : "A combinar";
    $("bag-total").textContent = BRL(subtotal);
    list.innerHTML = rows;
    empty.hidden = bag.length > 0; content.hidden = bag.length === 0;
    updateHeader();
    list.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => img.replaceWith(Object.assign(document.createElement("span"), { className: "photo-placeholder", textContent: img.alt || "Imagem indisponível" })), { once: true }));
  }
  $("bag-items").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]"); if (!button) return;
    const index = Number(button.dataset.index); const item = bag[index]; if (!item) return;
    if (button.dataset.action === "increase") item.qtd = Math.min(99, item.qtd + 1);
    if (button.dataset.action === "decrease") item.qtd = Math.max(1, item.qtd - 1);
    if (button.dataset.action === "remove") bag.splice(index, 1);
    write("gg_bag", bag); render();
  });
  $("clear-bag").addEventListener("click", () => { bag = []; write("gg_bag", bag); render(); });
  await loadProducts(); cleanBag(); render();
})();

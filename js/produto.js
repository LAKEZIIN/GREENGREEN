(async () => {
  const $ = (id) => document.getElementById(id);
  const BRL = (value) => Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const get = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const put = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cfg = window.GG_CONFIG || {};
  let products = [];
  try {
    const response = await fetch("produtos/produtos.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json(); products = Array.isArray(data.produtos) ? data.produtos : [];
  } catch (error) { console.error(error); }
  const id = new URLSearchParams(location.search).get("id");
  const p = products.find((product) => product.id === id && product.ativo !== false && product.publicado !== false);
  let wish = get("gg_wish", []), bag = get("gg_bag", []), profile = get("gg_prof", { tags: {}, seen: {} });
  if (!Array.isArray(wish)) wish = [];
  if (!Array.isArray(bag)) bag = [];
  if (!profile || typeof profile !== "object" || Array.isArray(profile)) profile = { tags: {}, seen: {} };
  profile.tags ||= {}; profile.seen ||= {};
  const updateCounts = () => {
    const bagCount = $("bag-count"), wishCount = $("wish-count");
    const count = bag.reduce((sum, item) => sum + (Number(item.qtd) || 0), 0);
    if (bagCount) { bagCount.textContent = count; bagCount.hidden = !count; }
    if (wishCount) { wishCount.textContent = wish.length; wishCount.hidden = !wish.length; }
  };
  updateCounts();
  if (!p) { $("pdp-missing").hidden = false; return; }
  $("pdp").hidden = false; document.title = `${p.nome} | ${cfg.storeName || "GREENGREEN"}`;
  const promo = Number(p.precoPromo) > 0 && Number(p.precoPromo) < Number(p.preco);
  const price = promo ? Number(p.precoPromo) : Number(p.preco);
  $("p-nome").textContent = p.nome;
  $("p-price").innerHTML = (promo ? `<s>${BRL(p.preco)}</s> ` : "") + `<b>${BRL(price)}</b>`;
  const pixDiscount = Math.max(0, Math.min(90, Number(cfg.pixDiscountPercent) || 0));
  $("p-pix").hidden = pixDiscount <= 0;
  if (pixDiscount > 0) $("p-pix").innerHTML = `<b>${BRL(price * (1 - pixDiscount / 100))}</b> no Pix (${pixDiscount}% de desconto, sujeito à confirmação da loja)`;
  const installments = Math.max(0, Math.min(12, Number(cfg.installments) || 0));
  $("p-parc").hidden = installments <= 0;
  if (installments > 0) $("p-parc").textContent = `ou ${installments}x de ${BRL(price / installments)} (condição a confirmar com a loja)`;

  const gen = { feminino: ["Feminino", "feminino.html"], masculino: ["Masculino", "masculino.html"], unisex: ["Unissex", ""], infantil: ["Infantil", "infantil.html"] };
  const productTags = (p.tags || []).filter((tag) => gen[tag]);
  const tagLabel = productTags.length ? "Disponível em: " + productTags.map((tag) => gen[tag][1] ? `<a href="${gen[tag][1]}">${gen[tag][0]}</a>` : gen[tag][0]).join(", ") : "";
  $("p-tags").innerHTML = [tagLabel, p.freteGratis ? "Frete grátis" : ""].filter(Boolean).join(" · ");

  const photos = Array.isArray(p.fotos) ? p.fotos : [];
  const showPhoto = (index) => {
    $("gmain").innerHTML = photos[index] ? `<img src="${esc(photos[index])}" alt="${esc(p.nome)}">` : `<span class="photo-placeholder">Imagem do produto não cadastrada</span>`;
    [...$("thumbs").children].forEach((button, key) => key === index ? button.setAttribute("aria-current", "true") : button.removeAttribute("aria-current"));
  };
  $("thumbs").innerHTML = photos.length > 1 ? photos.map((photo, index) => `<button type="button" class="th" aria-label="Ver foto ${index + 1}"><img src="${esc(photo)}" alt=""></button>`).join("") : "";
  $("thumbs").addEventListener("click", (event) => { const button = event.target.closest(".th"); if (button) showPhoto([...$("thumbs").children].indexOf(button)); });
  showPhoto(0);
  $("gmain").addEventListener("error", (event) => { if (event.target.tagName === "IMG") event.target.replaceWith(Object.assign(document.createElement("span"), { className: "photo-placeholder", textContent: "Imagem indisponível" })); }, true);

  let color = (p.cores || []).length === 1 ? p.cores[0] : "", size = "";
  const buildOptions = (element, values, selected, choose) => {
    element.innerHTML = values.map((value) => `<button type="button" class="opt" aria-pressed="${value === selected}">${esc(value)}</button>`).join("");
    element.addEventListener("click", (event) => {
      const button = event.target.closest(".opt"); if (!button) return;
      choose(button.textContent);
      [...element.children].forEach((child) => child.setAttribute("aria-pressed", String(child === button)));
    });
  };
  $("sec-cor").hidden = !(p.cores || []).length; $("sec-tam").hidden = !(p.tamanhos || []).length;
  buildOptions($("p-cores"), p.cores || [], color, (value) => { color = value; });
  buildOptions($("p-tams"), p.tamanhos || [], "", (value) => { size = value; });
  const say = (message, type = "") => { $("p-msg").textContent = message; $("p-msg").className = "msg" + (type ? ` ${type}` : ""); };

  $("add").addEventListener("click", () => {
    if (!color && (p.cores || []).length) return say("Escolha uma cor.", "error");
    if (!size && (p.tamanhos || []).length) return say("Escolha um tamanho.", "error");
    const item = bag.find((entry) => entry.id === p.id && entry.cor === color && entry.tam === size);
    if (item) item.qtd = Math.min(99, (Number(item.qtd) || 1) + 1); else bag.push({ id: p.id, cor: color, tam: size, qtd: 1 });
    put("gg_bag", bag); if (size) { profile.tamanho = size; put("gg_prof", profile); }
    updateCounts(); say("Adicionado à sacola.", "ok");
  });
  const wishButton = $("p-wish");
  wishButton.setAttribute("aria-pressed", String(wish.includes(p.id)));
  wishButton.addEventListener("click", () => {
    wish = wish.includes(p.id) ? wish.filter((item) => item !== p.id) : [...wish, p.id];
    put("gg_wish", wish); wishButton.setAttribute("aria-pressed", String(wish.includes(p.id))); updateCounts();
  });
  $("p-share").addEventListener("click", async () => {
    try {
      if (navigator.share) await navigator.share({ title: p.nome, url: location.href });
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(location.href); say("Link copiado.", "ok"); }
      else say("Copie o endereço desta página para compartilhar.");
    } catch {}
  });

  $("cep-form").addEventListener("submit", async (event) => {
    event.preventDefault(); const cep = $("cep").value.replace(/\D/g, ""), out = $("cep-out");
    if (cep.length !== 8) { out.textContent = "Digite um CEP com 8 números."; return; }
    out.textContent = "Consultando CEP...";
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`); if (!response.ok) throw new Error("Falha na consulta");
      const data = await response.json();
      out.textContent = data.erro ? "CEP não encontrado." : `${[data.logradouro, data.bairro].filter(Boolean).join(", ")}${data.localidade ? ` · ${data.localidade}/${data.uf}` : ""}. ${p.freteGratis ? "Este produto tem frete grátis." : "O valor e o prazo da entrega serão confirmados no atendimento."}`;
    } catch { out.textContent = "Não foi possível consultar o CEP agora."; }
  });

  const details = [p.descricao, p.composicao && `Composição: ${p.composicao}`, (p.cores || []).length && `Cores: ${p.cores.join(", ")}`, (p.tamanhos || []).length && `Tamanhos: ${p.tamanhos.join(", ")}`].filter(Boolean);
  $("p-det").innerHTML = details.map((text) => `<p>${esc(text)}</p>`).join("") || "<p>Detalhes deste produto ainda não cadastrados.</p>";
  const reportEmail = String(cfg.contactEmail || "").trim();
  if (reportEmail) $("p-report").innerHTML = `<a href="mailto:${encodeURIComponent(reportEmail)}?subject=${encodeURIComponent("Dúvida sobre " + p.nome)}">Fale com a loja sobre este produto</a>`;
  else $("p-report").hidden = true;

  const start = Date.now(); let scored = false;
  const updateProfile = () => {
    const seconds = (Date.now() - start) / 1000; if (scored || seconds < 5) return; scored = true;
    const weight = Math.min(3, Math.floor(seconds / 15) + 1);
    profile.seen ||= {}; profile.tags ||= {};
    profile.seen[p.id] = (profile.seen[p.id] || 0) + weight;
    [...(p.tags || []), p.categoria].filter(Boolean).forEach((tag) => { profile.tags[tag] = (profile.tags[tag] || 0) + weight; });
    put("gg_prof", profile);
  };
  addEventListener("pagehide", updateProfile); document.addEventListener("visibilitychange", () => { if (document.hidden) updateProfile(); });
})();

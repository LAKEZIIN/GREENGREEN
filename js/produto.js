(async () => {
  const $ = (id) => document.getElementById(id);
  const BRL = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---- AJUSTE AQUI ----
  const PIX_DESCONTO = 0.05;  // 5% de desconto no Pix
  const PARCELAS = 3;         // parcelas sem juros
  const SAC_EMAIL = "";       // e-mail do SAC (ativa "Relatar um problema")

  const id = new URLSearchParams(location.search).get("id");
  let products = [];
  try { products = (await (await fetch("produtos/produtos.json")).json()).produtos || []; } catch {}
  const p = products.find((x) => x.id === id);
  let wish = get("gg_wish", []);
  const bag = get("gg_bag", []);
  const prof = get("gg_prof", { tags: {}, seen: {} });

  const counts = () => {
    const n = bag.reduce((s, i) => s + (i.qtd || 1), 0);
    $("bag-count").textContent = n; $("bag-count").hidden = !n;
    $("wish-count").textContent = wish.length; $("wish-count").hidden = !wish.length;
  };
  counts();
  $("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("search-input").value.trim();
    location.href = "index.html" + (q ? "?q=" + encodeURIComponent(q) : "");
  });

  if (!p) { $("pdp-missing").hidden = false; return; }
  $("pdp").hidden = false;
  document.title = `${p.nome} | GREENGREEN`;

  /* Preço */
  const promo = p.precoPromo && p.precoPromo < p.preco;
  const price = promo ? p.precoPromo : p.preco;
  $("p-nome").textContent = p.nome;
  $("p-price").innerHTML = (promo ? `<s>${BRL(p.preco)}</s> ` : "") + `<b>${BRL(price)}</b>`;
  $("p-pix").innerHTML = `<b>${BRL(price * (1 - PIX_DESCONTO))}</b> no Pix (${Math.round(PIX_DESCONTO * 100)}% de desconto)`;
  $("p-parc").textContent = `ou ${PARCELAS}x de ${BRL(price / PARCELAS)} sem juros` + (p.freteGratis ? " · Frete grátis" : "");

  /* Disponível em (masculino, feminino, unissex, infantil) */
  const GEN = { feminino: ["Feminino", "feminino.html"], masculino: ["Masculino", "masculino.html"], unisex: ["Unissex", ""], infantil: ["Infantil", "infantil.html"] };
  const tags = (p.tags || []).filter((t) => GEN[t]);
  $("p-tags").innerHTML = tags.length ? "Disponível em: " + tags.map((t) => GEN[t][1] ? `<a href="${GEN[t][1]}">${GEN[t][0]}</a>` : GEN[t][0]).join(", ") : "";

  /* Galeria */
  const fotos = p.fotos || [];
  const show = (i) => {
    $("gmain").innerHTML = fotos[i] ? `<img src="${esc(fotos[i])}" alt="${esc(p.nome)}">` : "";
    [...$("thumbs").children].forEach((b, k) => (k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")));
  };
  $("thumbs").innerHTML = fotos.length > 1 ? fotos.map((f, i) => `<button type="button" class="th" aria-label="Ver foto ${i + 1}"><img src="${esc(f)}" alt=""></button>`).join("") : "";
  $("thumbs").addEventListener("click", (e) => { const b = e.target.closest(".th"); if (b) show([...$("thumbs").children].indexOf(b)); });
  show(0);

  /* Cor e tamanho */
  let cor = (p.cores || []).length === 1 ? p.cores[0] : "", tam = "";
  const chips = (el, list, cur, pick) => {
    el.innerHTML = list.map((v) => `<button type="button" class="opt" aria-pressed="${v === cur}">${esc(v)}</button>`).join("");
    el.onclick = (e) => {
      const b = e.target.closest(".opt"); if (!b) return;
      pick(b.textContent);
      [...el.children].forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    };
  };
  $("sec-cor").hidden = !(p.cores || []).length;
  $("sec-tam").hidden = !(p.tamanhos || []).length;
  chips($("p-cores"), p.cores || [], cor, (v) => (cor = v));
  chips($("p-tams"), p.tamanhos || [], "", (v) => (tam = v));

  const say = (t, type) => { $("p-msg").textContent = t; $("p-msg").className = "msg" + (type ? " " + type : ""); };

  /* Sacola, desejos, compartilhar */
  $("add").addEventListener("click", () => {
    if (!cor && (p.cores || []).length) return say("Escolha a cor.", "error");
    if (!tam && (p.tamanhos || []).length) return say("Escolha o tamanho.", "error");
    const it = bag.find((x) => x.id === p.id && x.cor === cor && x.tam === tam);
    if (it) it.qtd = (it.qtd || 1) + 1; else bag.push({ id: p.id, cor, tam, qtd: 1 });
    put("gg_bag", bag);
    if (tam) { prof.tamanho = tam; put("gg_prof", prof); }
    counts(); say("Adicionado à sacola.", "ok");
  });
  const wb = $("p-wish");
  wb.setAttribute("aria-pressed", String(wish.includes(p.id)));
  wb.addEventListener("click", () => {
    wish = wish.includes(p.id) ? wish.filter((x) => x !== p.id) : [...wish, p.id];
    put("gg_wish", wish); wb.setAttribute("aria-pressed", String(wish.includes(p.id))); counts();
  });
  $("p-share").addEventListener("click", async () => {
    try {
      if (navigator.share) await navigator.share({ title: p.nome, url: location.href });
      else { await navigator.clipboard.writeText(location.href); say("Link copiado.", "ok"); }
    } catch {}
  });

  /* CEP (ViaCEP) */
  $("cep-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const cep = $("cep").value.replace(/\D/g, "");
    const out = $("cep-out");
    if (cep.length !== 8) { out.textContent = "Digite um CEP com 8 números."; return; }
    out.textContent = "Buscando...";
    try {
      const d = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();
      out.textContent = d.erro ? "CEP não encontrado." : `${[d.logradouro, d.bairro].filter(Boolean).join(", ")} ${d.localidade}/${d.uf}. O cálculo de frete e prazo será ativado junto com a integração de entrega.`;
    } catch { out.textContent = "Não foi possível buscar o CEP agora."; }
  });

  /* Detalhes */
  const det = [p.descricao, p.composicao && `Composição: ${p.composicao}`, (p.cores || []).length && `Cores: ${p.cores.join(", ")}`, (p.tamanhos || []).length && `Tamanhos: ${p.tamanhos.join(", ")}`].filter(Boolean);
  $("p-det").innerHTML = det.map((t) => `<p>${esc(t)}</p>`).join("") || "<p>Sem detalhes cadastrados.</p>";
  if (SAC_EMAIL) $("p-report").innerHTML = `<a href="mailto:${esc(SAC_EMAIL)}?subject=${encodeURIComponent("Problema no produto " + p.nome)}">Relatar um problema com este produto</a>`;
  else $("p-report").hidden = true;

  /* Tempo na página alimenta as recomendações */
  const t0 = Date.now(); let done = false;
  const dwell = () => {
    const s = (Date.now() - t0) / 1000;
    if (done || s < 5) return;
    done = true;
    const w = Math.min(3, Math.floor(s / 15) + 1);
    prof.seen[p.id] = (prof.seen[p.id] || 0) + w;
    [...(p.tags || []), p.categoria].filter(Boolean).forEach((t) => { prof.tags[t] = (prof.tags[t] || 0) + w; });
    put("gg_prof", prof);
  };
  addEventListener("pagehide", dwell);
  document.addEventListener("visibilitychange", () => { if (document.hidden) dwell(); });
})();

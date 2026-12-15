(async () => {
  const $ = (id) => document.getElementById(id);
  const BRL = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let products = [];
  try { products = (await (await fetch("produtos/produtos.json")).json()).produtos || []; } catch {}

  let wish = get("gg_wish", []);
  const bag = get("gg_bag", []);
  // Perfil de interesse guardado só neste aparelho (tags e produtos clicados)
  const prof = get("gg_prof", { tags: {}, seen: {} });
  let query = new URLSearchParams(location.search).get("q") || "";
  const view = document.body.dataset.page || "home";

  const isOffer = (p) => Boolean((p.precoPromo && p.precoPromo < p.preco) || p.freteGratis);
  const has = (p, t) => (p.tags || []).includes(t);
  const score = (p) =>
    (p.tags || []).reduce((s, t) => s + (prof.tags[t] || 0), 0) +
    (prof.tags[p.categoria] || 0) + (prof.seen[p.id] || 0) * 3 +
    (prof.tamanho && (p.tamanhos || []).includes(prof.tamanho) ? 1 : 0);
  const byScore = (a, b) => score(b) - score(a);
  const adult = (g) => (a) => a.filter((p) => !has(p, "infantil") && (has(p, g) || has(p, "unisex"))).sort(byScore);

  const VIEWS = {
    home: { title: "Todos os produtos", list: (a) => a.slice().sort(byScore) },
    ofertas: { title: "Ofertas", list: (a) => a.slice().sort((x, y) => isOffer(y) - isOffer(x) || byScore(x, y)) },
    masculino: { title: "Masculino", list: adult("masculino") },
    feminino: { title: "Feminino", list: adult("feminino") },
    infantil: { title: "Infantil", list: (a) => a.filter((p) => has(p, "infantil")).sort(byScore) },
    desejos: { title: "Lista de desejos", list: (a) => a.filter((p) => wish.includes(p.id)) },
    lancamento: { title: "Lançamento", list: () => [], empty: "Em breve." }
  };

  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
  const card = (p) => {
    const promo = p.precoPromo && p.precoPromo < p.preco;
    const price = promo ? p.precoPromo : p.preco;
    const liked = wish.includes(p.id);
    return `<article class="card">
      <a href="produto.html?id=${encodeURIComponent(p.id)}" data-id="${esc(p.id)}">
        <div class="ph">${p.fotos && p.fotos[0] ? `<img src="${esc(p.fotos[0])}" alt="${esc(p.nome)}" loading="lazy">` : ""}${promo ? `<span class="tag">-${Math.round((1 - p.precoPromo / p.preco) * 100)}%</span>` : ""}</div>
        <h3>${esc(p.nome)}</h3>
        <p class="price">${promo ? `<s>${BRL(p.preco)}</s>` : ""}<b>${BRL(price)}</b></p>
        <p class="sub2">3x de ${BRL(price / 3)}${p.freteGratis ? " · Frete grátis" : ""}</p>
      </a>
      <button class="heart" type="button" data-wish="${esc(p.id)}" aria-pressed="${liked}" aria-label="${liked ? "Remover da" : "Salvar na"} lista de desejos">${heart}</button>
    </article>`;
  };

  function counts() {
    $("wish-count").textContent = wish.length;
    $("wish-count").hidden = !wish.length;
    const n = bag.reduce((s, i) => s + (i.qtd || 1), 0);
    $("bag-count").textContent = n;
    $("bag-count").hidden = !n;
  }

  function render() {
    const q = query.trim().toLowerCase();
    let list = VIEWS[view].list(products);
    if (q) list = list.filter((p) => [p.nome, p.descricao, p.categoria, ...(p.tags || [])].join(" ").toLowerCase().includes(q));

    $("grid-title").textContent = q ? `Resultados para "${query.trim()}"` : VIEWS[view].title;
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("empty").textContent = VIEWS[view].empty || (q ? "Nenhum produto encontrado." : "Nenhum produto por aqui ainda.");

    if ($("hero")) $("hero").hidden = !(view === "home" && !q && $("hero").dataset.has);
    if ($("rec")) {
      let rec = products.slice().sort(byScore).slice(0, 6);
      // Algumas ofertas nas recomendações, sem tirar o foco da página Ofertas
      const offers = products.filter((p) => isOffer(p) && !rec.includes(p)).slice(0, 2);
      rec = [...rec, ...offers];
      $("rec").hidden = !(view === "home" && !q && rec.length);
      $("rec-grid").innerHTML = rec.map(card).join("");
    }
  }

  document.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wish]");
    if (w) {
      const id = w.dataset.wish;
      wish = wish.includes(id) ? wish.filter((x) => x !== id) : [...wish, id];
      put("gg_wish", wish);
      counts();
      return view === "desejos" ? render() : document.querySelectorAll(`[data-wish="${CSS.escape(id)}"]`).forEach((b) => {
        const on = wish.includes(id);
        b.setAttribute("aria-pressed", String(on));
        b.setAttribute("aria-label", (on ? "Remover da" : "Salvar na") + " lista de desejos");
      });
    }
    const a = e.target.closest(".card a[data-id]");
    if (a) {
      const p = products.find((x) => x.id === a.dataset.id);
      if (!p) return;
      prof.seen[p.id] = (prof.seen[p.id] || 0) + 1;
      [...(p.tags || []), p.categoria].filter(Boolean).forEach((t) => { prof.tags[t] = (prof.tags[t] || 0) + 1; });
      put("gg_prof", prof);
    }
  });

  $("search-form").addEventListener("submit", (e) => e.preventDefault());
  $("search-input").addEventListener("input", (e) => { query = e.target.value; render(); });

  /* ---------- Banners: lê banners/banners.json (gerado por gerar-banners.js) ---------- */
  if ($("hero")) try {
    const files = (await (await fetch("banners/banners.json")).json()).banners || [];
    if (files.length) {
      $("slides").innerHTML = files.map((f, i) => `<img src="banners/${encodeURIComponent(f)}" alt="" ${i ? "" : 'class="on"'}>`).join("");
      $("dots").innerHTML = files.length > 1 ? files.map((_, i) => `<button type="button" aria-label="Banner ${i + 1}" ${i ? "" : 'aria-current="true"'}></button>`).join("") : "";
      $("hero").dataset.has = "1";
      const imgs = [...$("slides").children], dots = [...$("dots").children];
      let i = 0, timer;
      const go = (n) => {
        i = (n + imgs.length) % imgs.length;
        imgs.forEach((im, k) => im.classList.toggle("on", k === i));
        dots.forEach((d, k) => (k === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
      };
      const start = () => {
        if (imgs.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        stop(); timer = setInterval(() => go(i + 1), 5000);
      };
      const stop = () => clearInterval(timer);
      dots.forEach((d, k) => d.addEventListener("click", () => { go(k); start(); }));
      $("hero").addEventListener("mouseenter", stop);
      $("hero").addEventListener("mouseleave", start);
      start();
    }
  } catch {}

  $("search-input").value = query;
  counts();
  render();
})();

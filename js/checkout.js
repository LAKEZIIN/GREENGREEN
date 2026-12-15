(async () => {
  const $ = (id) => document.getElementById(id);
  const BRL = (value) => Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cfg = window.GG_CONFIG || {};
  const storedBag = read("gg_bag", []);
  const bag = Array.isArray(storedBag) ? storedBag.filter((item) => item && typeof item === "object") : [];
  let products = [];
  try {
    const response = await fetch("produtos/produtos.json", { cache: "no-store" });
    if (!response.ok) throw new Error("catálogo indisponível");
    const data = await response.json(); products = Array.isArray(data.produtos) ? data.produtos : [];
  } catch { products = []; }
  const activeProducts = products.filter((p) => p.ativo !== false && p.publicado !== false);
  const lines = bag.map((item) => ({ item, product: activeProducts.find((p) => p.id === item.id), qty: Math.max(1, Math.min(99, Number(item.qtd) || 1)) })).filter((x) => x.product);
  if (!lines.length) { window.location.replace("sacola.html"); return; }
  const priceOf = (p) => Number(p.precoPromo) > 0 && Number(p.precoPromo) < Number(p.preco) ? Number(p.precoPromo) : Number(p.preco || 0);
  const subtotal = lines.reduce((sum, line) => sum + priceOf(line.product) * line.qty, 0);
  const freeShip = lines.every((line) => line.product.freteGratis === true)
    || (cfg.freeShippingThreshold != null && subtotal >= Number(cfg.freeShippingThreshold));
  $("checkout-items").innerHTML = lines.map(({ item, product, qty }) => `<li><span>${esc(product.nome)} × ${qty}<small>${item.cor ? ` · ${esc(item.cor)}` : ""}${item.tam ? ` · ${esc(item.tam)}` : ""}</small></span><b>${BRL(priceOf(product) * qty)}</b></li>`).join("");
  $("checkout-subtotal").textContent = BRL(subtotal);
  $("checkout-shipping").textContent = freeShip ? "Grátis" : "A confirmar";
  $("checkout-total").textContent = BRL(subtotal);
  if (!freeShip) $("shipping-note").hidden = false;
  $("payment-note").hidden = false;

  const cepInput = $("checkout-cep");
  cepInput.addEventListener("input", () => {
    const digits = cepInput.value.replace(/\D/g, "").slice(0, 8);
    cepInput.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  });
  cepInput.addEventListener("blur", async () => {
    const cep = cepInput.value.replace(/\D/g, ""); if (cep.length !== 8) return;
    $("cep-status").textContent = "Consultando CEP...";
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) throw new Error("CEP indisponível");
      const data = await response.json();
      if (data.erro) { $("cep-status").textContent = "CEP não encontrado. Confira os números."; return; }
      $("checkout-address").value = data.logradouro || $("checkout-address").value;
      $("checkout-neighborhood").value = data.bairro || $("checkout-neighborhood").value;
      $("checkout-city").value = data.localidade || $("checkout-city").value;
      $("checkout-state").value = data.uf || $("checkout-state").value;
      $("cep-status").textContent = "Endereço localizado. Confira e complete os campos.";
    } catch { $("cep-status").textContent = "Não foi possível consultar o CEP. Preencha o endereço manualmente."; }
  });

  $("checkout-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const whatsapp = String(cfg.whatsapp || "").replace(/\D/g, "");
    const email = String(cfg.contactEmail || "").trim();
    if (!whatsapp && !email) {
      $("checkout-error").textContent = "A loja ainda não cadastrou um WhatsApp ou e-mail comercial. Preencha esses dados em js/config.js para habilitar o envio do pedido.";
      $("checkout-error").hidden = false; return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    const orderId = `GG-${new Date().toISOString().replace(/\D/g, "").slice(0, 14)}`;
    const orderLines = lines.map(({ item, product, qty }) => `• ${product.nome} | ${qty} un. | ${item.cor || "Cor não se aplica"} | ${item.tam || "Tamanho não se aplica"} | ${BRL(priceOf(product) * qty)}`).join("\n");
    const message = [
      `Olá! Gostaria de confirmar o pedido ${orderId} na ${cfg.storeName || "GREENGREEN"}.`, "",
      orderLines, "", `Subtotal: ${BRL(subtotal)}`, `Frete: ${freeShip ? "Grátis" : "A confirmar"}`, `Total dos produtos: ${BRL(subtotal)}`, "",
      `Nome: ${data.customerName}`, `E-mail: ${data.customerEmail}`, `Telefone: ${data.customerPhone}`,
      `CEP: ${data.cep}`, `Endereço: ${data.address}, ${data.number}${data.complement ? `, ${data.complement}` : ""}`,
      `Bairro: ${data.neighborhood}`, `Cidade/UF: ${data.city}/${data.state}`, `Referência: ${data.instructions || "Não informado"}`, "",
      "Solicito a confirmação de disponibilidade, frete, prazo e forma de pagamento antes de concluir a compra."
    ].join("\n");
    const link = whatsapp
      ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
      : `mailto:${email}?subject=${encodeURIComponent(`Pedido ${orderId} - ${cfg.storeName || "GREENGREEN"}`)}&body=${encodeURIComponent(message)}`;
    const anchor = $("send-order");
    anchor.href = link; anchor.hidden = false;
    anchor.textContent = whatsapp ? "Abrir WhatsApp para enviar o pedido" : "Abrir e-mail para enviar o pedido";
    $("checkout-error").hidden = true;
    $("send-note").hidden = false;
    $("checkout-form").hidden = true;
    $("send-order").focus();
    // Não limpar a sacola: só remover os itens depois de confirmação real do vendedor.
  });
})();

// Uso: node gerar-banners.js  (rode depois de colocar ou tirar imagens da pasta banners/)
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "banners");
fs.mkdirSync(dir, { recursive: true });
const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f)).sort();
fs.writeFileSync(path.join(dir, "banners.json"), JSON.stringify({ banners: files }, null, 2));
console.log(files.length + " banner(s) na lista.");

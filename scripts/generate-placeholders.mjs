import fs from "node:fs";
import path from "node:path";

const outDir = "public/images/placeholders";
fs.mkdirSync(outDir, { recursive: true });

const palettes = {
  light: { bg1: "#EFE1CB", bg2: "#E6D3AE", dot: "#C6A05C", dot2: "#9C6B57" },
  dark:  { bg1: "#241C16", bg2: "#120E0B", dot: "#C6A05C", dot2: "#8a6b3f" },
};

function swatch(id, variant, seed) {
  const p = palettes[variant];
  const rand = (n) => {
    // simple deterministic pseudo-random from seed
    let x = Math.sin(seed * 999 + n) * 10000;
    return x - Math.floor(x);
  };
  let circles = "";
  for (let i = 0; i < 14; i++) {
    const cx = 40 + rand(i) * 720;
    const cy = 40 + rand(i + 50) * 520;
    const r = 2 + rand(i + 100) * 3;
    const fill = i % 2 === 0 ? p.dot : p.dot2;
    circles += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" opacity="0.55"/>`;
  }
  let lines = "";
  for (let i = 0; i < 10; i++) {
    const y = i * 60 - 40;
    lines += `<line x1="-40" y1="${y}" x2="840" y2="${y + 640}" stroke="${p.dot}" stroke-width="1" opacity="0.05"/>`;
  }
  return `<svg width="800" height="600" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="100%" stop-color="${p.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g${id})"/>
  ${lines}
  ${circles}
</svg>`;
}

const names = [
  ["bridal-trousseau", "light", 1],
  ["reception-edit", "dark", 2],
  ["festive-wear", "light", 3],
  ["heirloom-sarees", "light", 4],
  ["kids-collection", "dark", 5],
  ["arrival-1", "light", 6],
  ["arrival-2", "dark", 7],
  ["arrival-3", "light", 8],
  ["arrival-4", "dark", 9],
  ["arrival-5", "light", 10],
  ["portrait-designer", "dark", 11],
  ["craft-1", "dark", 12],
  ["craft-2", "dark", 13],
  ["craft-3", "dark", 14],
  ["craft-4", "dark", 15],
  ["gallery-1", "light", 16],
  ["gallery-2", "dark", 17],
  ["gallery-3", "light", 18],
  ["gallery-4", "dark", 19],
  ["gallery-5", "light", 20],
  ["gallery-6", "dark", 21],
  ["gallery-7", "light", 22],
  ["gallery-8", "dark", 23],
  ["product-generic-1", "light", 24],
  ["product-generic-2", "dark", 25],
  ["product-generic-3", "light", 26],
  ["hero-motif", "dark", 27],
];

for (const [name, variant, seed] of names) {
  fs.writeFileSync(path.join(outDir, `${name}.svg`), swatch(name, variant, seed));
}
console.log("Generated", names.length, "placeholder swatches");

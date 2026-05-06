#!/usr/bin/env node
/**
 * Gera placeholders SVG profissionais enquanto as APIs de imagem não têm crédito.
 * Podem ser substituídos pelos assets reais com: npm run gen:all
 */
const fs = require("fs");
const path = require("path");

const PUBLIC = path.resolve(__dirname, "..", "public");

const placeholders = [
  {
    file: "images/hero-dashboard.jpg",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1792" height="1024" viewBox="0 0 1792 1024">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F97316"/>
      <stop offset="40%" stop-color="#FB923C"/>
      <stop offset="70%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0C4A6E"/>
    </linearGradient>
  </defs>
  <rect width="1792" height="1024" fill="url(#sky)"/>
  <ellipse cx="896" cy="1200" rx="1100" ry="400" fill="url(#sea)"/>
  <!-- Pão de Açúcar -->
  <ellipse cx="1300" cy="600" rx="120" ry="160" fill="#1a5c2a"/>
  <ellipse cx="1200" cy="680" rx="160" ry="180" fill="#166534"/>
  <!-- Corcovado -->
  <polygon points="800,200 750,600 850,600" fill="#14532d"/>
  <rect x="793" y="160" width="14" height="50" fill="#f1f5f9" opacity="0.9"/>
  <line x1="800" y1="155" x2="770" y2="175" stroke="#f1f5f9" stroke-width="4" opacity="0.9"/>
  <line x1="800" y1="155" x2="830" y2="175" stroke="#f1f5f9" stroke-width="4" opacity="0.9"/>
  <!-- Praia -->
  <ellipse cx="500" cy="900" rx="600" ry="80" fill="#FEF3C7" opacity="0.7"/>
  <!-- Água -->
  <ellipse cx="500" cy="870" rx="620" ry="60" fill="#38BDF8" opacity="0.6"/>
</svg>`,
  },
  {
    file: "logo.png",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="160" viewBox="0 0 400 160">
  <defs>
    <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A3D3D"/>
      <stop offset="100%" stop-color="#00A878"/>
    </linearGradient>
  </defs>
  <rect width="400" height="160" fill="white"/>
  <!-- Cristo ícone -->
  <rect x="55" y="20" width="10" height="40" fill="url(#logoGrad)" rx="2"/>
  <line x1="60" y1="35" x2="38" y2="48" stroke="url(#logoGrad)" stroke-width="6" stroke-linecap="round"/>
  <line x1="60" y1="35" x2="82" y2="48" stroke="url(#logoGrad)" stroke-width="6" stroke-linecap="round"/>
  <!-- Pulso digital -->
  <polyline points="95,55 110,55 118,30 126,80 134,40 142,65 155,65" fill="none" stroke="#00A878" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Texto -->
  <text x="170" y="55" font-family="Arial, sans-serif" font-weight="900" font-size="32" fill="#0A3D3D">Rio</text>
  <text x="170" y="85" font-family="Arial, sans-serif" font-weight="400" font-size="22" fill="#00A878">ao Vivo</text>
  <text x="55" y="130" font-family="Arial, sans-serif" font-size="11" fill="#64748b" letter-spacing="4">PORTAL DA CIDADE</text>
</svg>`,
  },
  {
    file: "icon-192.png",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 192 192">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A3D3D"/>
      <stop offset="100%" stop-color="#0D5C5C"/>
    </linearGradient>
  </defs>
  <rect width="192" height="192" fill="url(#bg)" rx="36"/>
  <rect x="88" y="30" width="16" height="60" fill="#00A878" rx="3"/>
  <line x1="96" y1="58" x2="60" y2="78" stroke="#00A878" stroke-width="10" stroke-linecap="round"/>
  <line x1="96" y1="58" x2="132" y2="78" stroke="#00A878" stroke-width="10" stroke-linecap="round"/>
  <polyline points="30,140 50,140 62,110 74,165 86,125 98,145 120,145 132,120 144,145 162,145" fill="none" stroke="#00A878" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
</svg>`,
  },
  {
    file: "og-image.jpg",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="ogBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0A3D3D"/>
      <stop offset="100%" stop-color="#052e2e"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)"/>
  <circle cx="200" cy="200" r="300" fill="#00A878" opacity="0.05"/>
  <circle cx="1100" cy="500" r="250" fill="#00A878" opacity="0.05"/>
  <text x="600" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="90" fill="white">Rio ao Vivo</text>
  <text x="600" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#00A878">Portal em Tempo Real da Cidade do Rio de Janeiro</text>
  <line x1="400" y1="340" x2="800" y2="340" stroke="#00A878" stroke-width="2" opacity="0.4"/>
  <text x="600" y="390" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#94a3b8">Trânsito · Clima · Segurança · Praias · Transporte · Emergência</text>
</svg>`,
  },
];

// Gerar ícones de transporte
const transportIcons = [
  { name: "metro.png", color: "#E85D04", label: "M", bg: "#FFF7ED" },
  { name: "brt.png", color: "#1D4ED8", label: "BRT", bg: "#EFF6FF" },
  { name: "vlt.png", color: "#CA8A04", label: "VLT", bg: "#FEFCE8" },
  { name: "supervia.png", color: "#DC2626", label: "SV", bg: "#FEF2F2" },
  { name: "barcas.png", color: "#0369A1", label: "⛴", bg: "#F0F9FF" },
  { name: "onibus.png", color: "#15803D", label: "🚌", bg: "#F0FDF4" },
  { name: "bike.png", color: "#EA580C", label: "🚲", bg: "#FFF7ED" },
  { name: "teleferico.png", color: "#7C3AED", label: "🚡", bg: "#FAF5FF" },
];

const weatherIcons = [
  { name: "sol-intenso.png", emoji: "☀️", color: "#F59E0B", bg: "#FFFBEB" },
  { name: "chuva-forte.png", emoji: "⛈️", color: "#3B82F6", bg: "#EFF6FF" },
  { name: "nublado.png", emoji: "⛅", color: "#94A3B8", bg: "#F8FAFC" },
  { name: "tempestade.png", emoji: "🌩️", color: "#EF4444", bg: "#FEF2F2" },
  { name: "uv.png", emoji: "🔆", color: "#F97316", bg: "#FFF7ED" },
  { name: "alagamento.png", emoji: "🌊", color: "#0EA5E9", bg: "#F0F9FF" },
  { name: "deslizamento.png", emoji: "⚠️", color: "#92400E", bg: "#FFFBEB" },
];

const securityIcons = [
  { name: "seguro.png", emoji: "🛡️", color: "#16A34A", bg: "#F0FDF4", label: "OK" },
  { name: "atencao.png", emoji: "⚠️", color: "#CA8A04", bg: "#FEFCE8", label: "!" },
  { name: "perigo.png", emoji: "🚨", color: "#DC2626", bg: "#FEF2F2", label: "X" },
  { name: "pm.png", emoji: "🚔", color: "#1D4ED8", bg: "#EFF6FF", label: "PM" },
  { name: "camera.png", emoji: "📷", color: "#0A3D3D", bg: "#F0FDFA", label: "CAM" },
];

const beachIcons = [
  { name: "bandeira-verde.png", emoji: "🏖️", color: "#16A34A", bg: "#F0FDF4" },
  { name: "bandeira-vermelha.png", emoji: "🚩", color: "#DC2626", bg: "#FEF2F2" },
  { name: "qualidade-agua.png", emoji: "💧", color: "#0EA5E9", bg: "#F0F9FF" },
  { name: "ondas.png", emoji: "🌊", color: "#0369A1", bg: "#EFF6FF" },
  { name: "lotacao.png", emoji: "👥", color: "#F59E0B", bg: "#FFFBEB" },
];

function makeIconSVG(emoji, color, bg, size = 128) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${bg}" rx="${size * 0.2}"/>
  <circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.35}" fill="${color}" opacity="0.15"/>
  <text x="${size / 2}" y="${size / 2 + size * 0.15}" text-anchor="middle" font-size="${size * 0.45}">${emoji}</text>
</svg>`;
}

function writeSVGasFile(dir, filename, svgContent) {
  const outDir = path.join(PUBLIC, dir);
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  // Write as .png file (SVG content, browser will handle it or we note it's SVG)
  fs.writeFileSync(path.join(outDir, filename), svgContent);
}

// Write main placeholders
for (const p of placeholders) {
  const dir = path.dirname(path.join(PUBLIC, p.file));
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC, p.file), p.svg);
  console.log(`✅ ${p.file}`);
}

// Write icon placeholders
for (const icon of transportIcons) {
  writeSVGasFile("icons/transport", icon.name, makeIconSVG(icon.label.length === 1 ? icon.label : "🚊", icon.color, icon.bg));
  console.log(`✅ icons/transport/${icon.name}`);
}
for (const icon of weatherIcons) {
  writeSVGasFile("icons/weather", icon.name, makeIconSVG(icon.emoji, icon.color, icon.bg));
  console.log(`✅ icons/weather/${icon.name}`);
}
for (const icon of securityIcons) {
  writeSVGasFile("icons/security", icon.name, makeIconSVG(icon.emoji, icon.color, icon.bg));
  console.log(`✅ icons/security/${icon.name}`);
}
for (const icon of beachIcons) {
  writeSVGasFile("icons/beach", icon.name, makeIconSVG(icon.emoji, icon.color, icon.bg));
  console.log(`✅ icons/beach/${icon.name}`);
}

console.log("\n🎉 Placeholders SVG gerados! Rode npm run gen:all quando as APIs tiverem crédito.");

#!/usr/bin/env node
/**
 * Script master — executa todos os geradores de assets em sequência
 */
const { execSync } = require("child_process");
const path = require("path");

const scripts = [
  { name: "🎨 Brand (Logo, Favicon, OG)", file: "generate-brand.js" },
  { name: "🖼️  Heroes (Backgrounds)", file: "generate-heroes.js" },
  { name: "🔷 Icons (Transporte, Clima, Segurança, Praias)", file: "generate-icons.js" },
  { name: "📐 Cards Isométricos & Ilustrações", file: "generate-cards.js" },
];

console.log("🚀 Rio ao Vivo — Geração de Assets com IA\n");
console.log("=".repeat(50));

for (const script of scripts) {
  console.log(`\n▶️  Iniciando: ${script.name}`);
  console.log("-".repeat(50));
  try {
    execSync(`node ${path.join(__dirname, script.file)}`, { stdio: "inherit" });
  } catch (e) {
    console.error(`❌ Erro em ${script.file}: ${e.message}`);
    console.log("⚠️  Continuando com próximo script...");
  }
}

console.log("\n" + "=".repeat(50));
console.log("🎉 Geração de assets concluída!");
console.log("📁 Verifique as pastas: public/images/ e public/icons/");

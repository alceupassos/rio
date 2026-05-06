#!/usr/bin/env node
/**
 * Gera ícones de transporte, clima, segurança e praias
 * Usa Nano Banana 2 (rápido, volume alto)
 */
const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env.local") });

const ICONS_DIR = path.resolve(__dirname, "..", "public", "icons");

const icons = [
  // Transporte
  {
    dir: "transport",
    name: "metro.png",
    prompt: "A single colorful 3D isometric icon of a Rio de Janeiro Metro train (orange/red color scheme, matches Metrô Rio line 1). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "brt.png",
    prompt: "A single colorful 3D isometric icon of a BRT articulated bus in blue and white (Rio de Janeiro TransOlímpica/Transcarioca). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "vlt.png",
    prompt: "A single colorful 3D isometric icon of a VLT (light rail tram) in yellow and white (Rio de Janeiro VLT Carioca). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "supervia.png",
    prompt: "A single colorful 3D isometric icon of a SuperVia commuter train in red and gray. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "barcas.png",
    prompt: "A single colorful 3D isometric icon of a passenger ferry boat on blue water (Barcas SA, Rio de Janeiro bay crossing). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "onibus.png",
    prompt: "A single colorful 3D isometric icon of a regular city bus in green and yellow (Rio de Janeiro municipal bus). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "bike.png",
    prompt: "A single colorful 3D isometric icon of a shared bicycle with an orange docking station (Itaú bike sharing, Rio de Janeiro). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "transport",
    name: "teleferico.png",
    prompt: "A single colorful 3D isometric icon of a cable car/teleférico gondola over a favela hillside (Morro do Alemão, Rio de Janeiro). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  // Clima
  {
    dir: "weather",
    name: "sol-intenso.png",
    prompt: "A single colorful 3D icon of an intense tropical sun with heat waves radiating. Bright yellow and orange. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "weather",
    name: "chuva-forte.png",
    prompt: "A single colorful 3D icon of heavy tropical rain with storm clouds and lightning bolt. Dark blue and electric yellow. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "weather",
    name: "nublado.png",
    prompt: "A single colorful 3D icon of partly cloudy sky — a white fluffy cloud partially covering a yellow sun. Soft blue and yellow. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "weather",
    name: "tempestade.png",
    prompt: "A single colorful 3D icon of a storm warning — dark thundercloud with lightning and heavy rain. Red alert triangle glow. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "weather",
    name: "uv.png",
    prompt: "A single colorful 3D icon representing extreme UV index — a powerful sun with UV rays and a small shield/protection symbol. Orange and purple colors. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "weather",
    name: "alagamento.png",
    prompt: "A single colorful 3D icon of a flood warning — rising water level with a house and warning arrow. Blue water, orange warning colors. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "weather",
    name: "deslizamento.png",
    prompt: "A single colorful 3D icon of a landslide/mudslide warning — rocks and soil falling down a hillside with a warning triangle. Brown and orange colors. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  // Segurança
  {
    dir: "security",
    name: "seguro.png",
    prompt: "A single colorful 3D icon of a green shield with a white checkmark — representing safe/secure status. Bright green, tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "security",
    name: "atencao.png",
    prompt: "A single colorful 3D icon of a yellow shield with an exclamation mark — representing caution/attention needed. Bright yellow, tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "security",
    name: "perigo.png",
    prompt: "A single colorful 3D icon of a red shield with an X mark — representing danger/high alert. Bright red, tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "security",
    name: "pm.png",
    prompt: "A single colorful 3D icon of a police car with flashing blue and red lights (Brazilian PMERJ patrol car). Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "security",
    name: "camera.png",
    prompt: "A single colorful 3D icon of a security surveillance camera in teal/dark color. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  // Praias
  {
    dir: "beach",
    name: "bandeira-verde.png",
    prompt: "A single colorful 3D icon of a green beach safety flag on a pole in sand — safe for swimming. Bright green, tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "beach",
    name: "bandeira-vermelha.png",
    prompt: "A single colorful 3D icon of a red beach danger flag on a pole in sand — dangerous currents, no swimming. Bright red, tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "beach",
    name: "qualidade-agua.png",
    prompt: "A single colorful 3D icon of a water quality drop — a large water droplet with a quality/analysis symbol inside. Blue and teal colors. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "beach",
    name: "ondas.png",
    prompt: "A single colorful 3D icon of ocean waves — stylized waves showing wave height. Blue and turquoise. Tactile clay-like 3D style. White background. No text. Square format.",
  },
  {
    dir: "beach",
    name: "lotacao.png",
    prompt: "A single colorful 3D icon of beach crowd density — a beach umbrella with small people silhouettes around it. Yellow and orange. Tactile clay-like 3D style. White background. No text. Square format.",
  },
];

async function generateIcon(ai, icon) {
  const outPath = path.join(ICONS_DIR, icon.dir, icon.name);
  if (fs.existsSync(outPath)) {
    console.log(`⏭️  Pulando (já existe): ${icon.dir}/${icon.name}`);
    return;
  }

  console.log(`🎨 Gerando: ${icon.dir}/${icon.name}...`);
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: icon.prompt,
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outPath, buffer);
      console.log(`✅ Salvo: public/icons/${icon.dir}/${icon.name}`);
    }
  }
}

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE });

  for (const icon of icons) {
    await generateIcon(ai, icon);
    await new Promise((r) => setTimeout(r, 800));
  }

  console.log("\n🎉 Todos os ícones gerados!");
}

main().catch((e) => { console.error("❌", e.message); process.exit(1); });

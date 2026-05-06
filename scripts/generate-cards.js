#!/usr/bin/env node
/**
 * Gera cards isométricos e ilustrações de estados
 * Usa Nano Banana Pro (alta qualidade, texto preciso)
 */
const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env.local") });

const IMAGES_DIR = path.resolve(__dirname, "..", "public", "images");

const cards = [
  {
    name: "card-isometrico-rio.png",
    model: "gemini-3-pro-image-preview",
    prompt: `Present a clear, 45° top-down isometric miniature 3D cartoon scene of Rio de Janeiro, featuring its most iconic landmarks: Christ the Redeemer on Corcovado, Sugarloaf Mountain (Pão de Açúcar), a slice of Copacabana beach with colorful umbrellas, Maracanã stadium, and the Museum of Tomorrow (Museu do Amanhã). Use soft, refined textures with realistic PBR materials and gentle, lifelike lighting and shadows. Integrate sunny tropical weather — bright sun, blue sky, a few fluffy clouds. Clean, minimalistic composition with a soft light blue solid background. At the top-center, place the title "Rio de Janeiro" in large bold sans-serif text, a prominent sun weather icon beneath it, then the current date and temperature "28°C". All text centered with consistent spacing, subtly overlapping the tops of the buildings.`,
  },
  {
    name: "card-isometrico-transporte.png",
    model: "gemini-3-pro-image-preview",
    prompt: `A 45° top-down isometric miniature 3D cartoon scene showing Rio de Janeiro's transportation network in a compact city view: a Metro train (orange, underground tunnel entrance), a BRT articulated bus (blue) on a dedicated lane, the VLT tram (yellow) on tracks through downtown streets, and a ferry boat (white) at a small dock on a bay. Colorful, clean, toy-like aesthetic. Soft PBR lighting with consistent shadows. Light beige background. No text.`,
  },
  {
    name: "card-isometrico-praias.png",
    model: "gemini-3-pro-image-preview",
    prompt: `A 45° top-down isometric miniature 3D cartoon scene of Rio de Janeiro's beachfront: Ipanema beach with colorful umbrellas and small people silhouettes, volleyball net, the Dois Irmãos mountain in the background, crystal clear turquoise water, lifeguard post. Vibrant tropical colors, clean and toy-like. PBR lighting, soft shadows. Light blue background. No text.`,
  },
  {
    name: "empty-state-alertas.png",
    model: "gemini-3-pro-image-preview",
    prompt: `A cheerful, friendly illustration of Rio de Janeiro with perfect weather: clear blue sky, the Christ the Redeemer statue with arms open, Sugarloaf Mountain, a calm Guanabara Bay, green trees. Everything is peaceful and calm. Soft pastel illustration style, warm and welcoming. Below the scene, at the bottom center, a simple caption area. White background. Clean, dashboard-friendly style.`,
  },
  {
    name: "empty-state-transporte.png",
    model: "gemini-3.1-flash-image-preview",
    prompt: `A friendly, minimal illustration showing all Rio de Janeiro transportation icons lined up happily: Metro, BRT bus, VLT tram, ferry boat, regular bus, bicycle. Colorful 3D cartoon style, all green/operational status. White background. Clean dashboard illustration style. No text.`,
  },
  {
    name: "error-state.png",
    model: "gemini-3-pro-image-preview",
    prompt: `A friendly, empathetic illustration of a small house on a Rio de Janeiro hillside/morro with a WiFi/signal disconnected icon floating above it with a subtle sad expression. Soft, pastel colors — not alarming. The style is warm and understanding, conveying temporary data unavailability. White background. Clean illustration style suitable for a dashboard error state.`,
  },
  {
    name: "card-seguranca-rio.png",
    model: "gemini-3-pro-image-preview",
    prompt: `A 45° top-down isometric miniature 3D cartoon scene of a safe Rio de Janeiro neighborhood: police patrol car, UPP (police pacification unit) outpost, security cameras on poles, well-lit streets. Clean, professional, reassuring aesthetic. Teal and blue color scheme. PBR lighting, soft shadows. Light background. No text.`,
  },
  {
    name: "sidebar-pattern.png",
    model: "gemini-3.1-flash-image-preview",
    prompt: `A subtle, seamless tileable texture pattern inspired by the iconic Copacabana beach boardwalk (calçadão de Copacabana) mosaic — black and white wavy lines pattern, but recolored in very dark teal (#0A3D3D) with faint slightly lighter teal wave lines. Very low contrast, elegant, minimal. Dark background suitable for a sidebar. 512x512 seamless pattern.`,
  },
];

async function generateCard(ai, card) {
  const outPath = path.join(IMAGES_DIR, card.name);
  if (fs.existsSync(outPath)) {
    console.log(`⏭️  Pulando (já existe): ${card.name}`);
    return;
  }

  console.log(`🎨 Gerando: ${card.name} (${card.model})...`);
  const response = await ai.models.generateContent({
    model: card.model,
    contents: card.prompt,
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outPath, buffer);
      console.log(`✅ Salvo: public/images/${card.name}`);
    }
  }
}

async function main() {
  const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE });

  for (const card of cards) {
    await generateCard(ai, card);
    await new Promise((r) => setTimeout(r, 2000));
  }

  console.log("\n🎉 Todos os cards e ilustrações gerados!");
}

main().catch((e) => { console.error("❌", e.message); process.exit(1); });

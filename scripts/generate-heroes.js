#!/usr/bin/env node
/**
 * Gera hero backgrounds para cada página
 * Usa OpenAI gpt-image-2
 */
const OpenAI = require("openai");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env.local") });

const IMAGES_DIR = path.resolve(__dirname, "..", "public", "images");

const heroes = [
  {
    name: "hero-dashboard.jpg",
    prompt: `Breathtaking aerial drone shot of Rio de Janeiro coastline at sunrise, showing Ipanema and Copacabana beaches side by side, the Two Brothers mountain (Dois Irmãos) towering in the background, and the deep blue Atlantic Ocean. Soft golden morning light, atmospheric haze over the granite mountains. Cinematic quality, wide panoramic view. No text, no watermarks.`,
  },
  {
    name: "hero-transporte.jpg",
    prompt: `Aerial view of the Rio de Janeiro Light Rail (VLT Carioca) gliding through the revitalized Porto Maravilha waterfront district, with the Museum of Tomorrow (Museu do Amanhã) prominently visible — its striking white cantilever architecture gleaming in the sunlight. Modern urban infrastructure, cranes, and the Guanabara Bay in the background. Cinematic, 16:9 aspect ratio.`,
  },
  {
    name: "hero-seguranca.jpg",
    prompt: `Dramatic nighttime aerial shot of Rio de Janeiro city lights forming a glittering carpet across the landscape, from the favelas on the hillsides to the affluent southern zone coastline. Moody, cinematic blue and gold tones. Urban sprawl, density, and contrast visible. Professional editorial photography. No text.`,
  },
  {
    name: "hero-praias.jpg",
    prompt: `Stunning aerial view of Ipanema Beach at golden sunset, with the iconic Dois Irmãos twin peaks silhouetted against a vivid orange and pink sky. Turquoise waves gently breaking on white sand, colorful beach umbrellas, a vibrant yet peaceful tropical paradise atmosphere. Cinematic quality, wide shot. No text.`,
  },
  {
    name: "hero-clima.jpg",
    prompt: `Dramatic cloudscape over Rio de Janeiro during a tropical storm build-up, showing the contrast between a dark storm front over the mountains and brilliant sunshine over the Guanabara Bay. Christ the Redeemer statue visible emerging from low clouds on Corcovado. Epic, cinematic natural lighting. No text.`,
  },
  {
    name: "hero-emergencia.jpg",
    prompt: `Rio de Janeiro rescue operations during a flooding event — emergency vehicles with lights, community resilience, firemen and civil defense workers coordinating. Realistic, documentary-style photography. Empathetic, shows human effort and city response. No sensationalism. Editorial quality.`,
  },
];

async function generateHero(openai, hero) {
  console.log(`🖼️  Gerando: ${hero.name}...`);
  const response = await openai.images.generate({
    model: "gpt-image-2",
    prompt: hero.prompt,
    n: 1,
    size: "1792x1024",
    response_format: "b64_json",
    quality: "high",
  });

  const imageData = response.data[0].b64_json;
  fs.writeFileSync(path.join(IMAGES_DIR, hero.name), Buffer.from(imageData, "base64"));
  console.log(`✅ Salvo: public/images/${hero.name}`);
}

async function main() {
  const openai = new OpenAI({ apiKey: process.env.OPENA_API_KEY });

  for (const hero of heroes) {
    await generateHero(openai, hero);
    await new Promise((r) => setTimeout(r, 1500));
  }

  console.log("\n🎉 Todos os hero images gerados!");
}

main().catch((e) => { console.error("❌", e.message); process.exit(1); });

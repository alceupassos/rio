#!/usr/bin/env node
/**
 * Gera assets de marca: Logo, Favicon, OG Image
 * Usa Nano Banana Pro (Gemini) para logo e OpenAI para OG
 */
const { GoogleGenAI } = require("@google/genai");
const OpenAI = require("openai");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env.local") });

const PUBLIC_DIR = path.resolve(__dirname, "..", "public");

async function generateLogo() {
  const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE });

  const prompt = `A modern, minimalist logo for "Rio ao Vivo" — a real-time city dashboard for Rio de Janeiro.
The logo features a stylized silhouette of Cristo Redentor (Christ the Redeemer) integrated with a digital/data pulse wave.
Colors: teal (#0A3D3D) and tropical green (#00A878). Clean, tech-forward, suitable for a dark sidebar.
White background. The brand name "Rio ao Vivo" in a modern sans-serif font below the icon mark.
The icon should work well at small sizes. Professional quality.`;

  console.log("🎨 Gerando logo com Nano Banana Pro...");
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents: prompt,
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(path.join(PUBLIC_DIR, "logo.png"), buffer);
      console.log("✅ Logo salvo: public/logo.png");
    }
  }
}

async function generateFavicon() {
  const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE });

  const prompt = `A simple app icon for a Rio de Janeiro city dashboard called "Rio ao Vivo".
Stylized Cristo Redentor silhouette on a teal (#0A3D3D) gradient background.
Minimal, recognizable at very small sizes (16x16, 32x32, 192x192).
Square format, no text. Clean, modern, professional.`;

  console.log("🔷 Gerando favicon com Nano Banana 2...");
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: prompt,
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(path.join(PUBLIC_DIR, "favicon.png"), buffer);
      fs.writeFileSync(path.join(PUBLIC_DIR, "icon-192.png"), buffer);
      fs.writeFileSync(path.join(PUBLIC_DIR, "icon-512.png"), buffer);
      console.log("✅ Favicon salvo: public/favicon.png, icon-192.png, icon-512.png");
    }
  }
}

async function generateOGImage() {
  const openai = new OpenAI({ apiKey: process.env.OPENA_API_KEY });

  const prompt = `A stunning panoramic view of Rio de Janeiro at golden hour, featuring the Christ the Redeemer statue on Corcovado mountain, Sugarloaf Mountain (Pão de Açúcar), and Guanabara Bay with the Rio-Niterói bridge in the distance. The sky has warm golden and orange tones. Professional editorial photography quality. 1200x630 landscape aspect ratio. No text overlay.`;

  console.log("🖼️ Gerando OG Image com OpenAI gpt-image-2...");
  const response = await openai.images.generate({
    model: "gpt-image-2",
    prompt,
    n: 1,
    size: "1792x1024",
    response_format: "b64_json",
  });

  const imageData = response.data[0].b64_json;
  fs.writeFileSync(path.join(PUBLIC_DIR, "og-image.jpg"), Buffer.from(imageData, "base64"));
  console.log("✅ OG Image salvo: public/og-image.jpg");
}

async function main() {
  try {
    await generateLogo();
    await generateFavicon();
    await generateOGImage();
    console.log("\n🎉 Todos os assets de marca gerados com sucesso!");
  } catch (error) {
    console.error("❌ Erro:", error.message);
    process.exit(1);
  }
}

main();

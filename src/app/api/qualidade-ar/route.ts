import { NextResponse } from "next/server";

export const revalidate = 3600; // 1 hora

// AQICN API - gratuita com chave
const AQICN_TOKEN = process.env.AQICN_TOKEN ?? "demo";


function aqiParaNivel(aqi: number): string {
  if (aqi <= 50) return "bom";
  if (aqi <= 100) return "moderado";
  if (aqi <= 150) return "ruim";
  if (aqi <= 200) return "muito-ruim";
  return "pessimo";
}

export async function GET() {
  try {
    // Tentar buscar da AQICN (free tier com token "demo" tem limite)
    const res = await fetch(
      `https://api.waqi.info/feed/@6441/?token=${AQICN_TOKEN}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) throw new Error(`AQICN erro: ${res.status}`);
    const json = await res.json();

    if (json.status !== "ok") throw new Error(`AQICN status: ${json.status}`);

    const d = json.data;
    const aqi = d.aqi as number;

    const qualidade = {
      aqi,
      nivel: aqiParaNivel(aqi),
      pm25: d.iaqi?.pm25?.v ?? 0,
      pm10: d.iaqi?.pm10?.v ?? 0,
      o3: d.iaqi?.o3?.v ?? 0,
      no2: d.iaqi?.no2?.v ?? 0,
      so2: d.iaqi?.so2?.v ?? 0,
      co: d.iaqi?.co?.v ?? 0,
      estacao: d.city?.name ?? "Rio de Janeiro",
      atualizadoEm: new Date().toISOString(),
    };

    return NextResponse.json({ qualidade, fonte: "AQICN / MonitorAr-Rio" });
  } catch (err) {
    console.error("[/api/qualidade-ar]", err);
    // Dados mock realistas para Rio de Janeiro (média histórica)
    return NextResponse.json({
      qualidade: {
        aqi: 42,
        nivel: "bom",
        pm25: 12.4,
        pm10: 28.6,
        o3: 38.2,
        no2: 41.1,
        so2: 5.2,
        co: 0.8,
        estacao: "Centro — Praça XV (MonitorAr-Rio)",
        atualizadoEm: new Date().toISOString(),
      },
      fonte: "mock",
    });
  }
}

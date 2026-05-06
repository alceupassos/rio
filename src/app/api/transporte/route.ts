import { NextResponse } from "next/server";

export const revalidate = 60; // 1 min

// DATA.RIO - API pública de GPS dos ônibus SPPO (sem autenticação)
const GPS_URL = "https://dados.mobilidade.rio/gps/sppo";

export async function GET() {
  try {
    const res = await fetch(GPS_URL, {
      next: { revalidate: 30 },
      headers: { "User-Agent": "RioAoVivo/1.0" },
    });

    if (!res.ok) throw new Error(`SPPO GPS erro: ${res.status}`);

    const data = await res.json();

    // A API retorna array de veículos com posição GPS
    const veiculos = (Array.isArray(data) ? data : data.veiculos ?? []).slice(0, 100);

    // Agrupar por linha para estatísticas
    const por_linha: Record<string, number> = {};
    for (const v of veiculos) {
      const linha = v.linha ?? v.line ?? "??";
      por_linha[linha] = (por_linha[linha] ?? 0) + 1;
    }

    const topLinhas = Object.entries(por_linha)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([linha, count]) => ({ linha, onibusAtivos: count }));

    return NextResponse.json({
      totalVeiculos: veiculos.length,
      topLinhas,
      amostra: veiculos.slice(0, 20).map((v: { linha?: string; line?: string; latitude?: number; lat?: number; longitude?: number; lon?: number; velocidade?: number; speed?: number }) => ({
        linha: v.linha ?? v.line,
        lat: v.latitude ?? v.lat,
        lon: v.longitude ?? v.lon,
        velocidade: v.velocidade ?? v.speed ?? 0,
      })),
      atualizadoEm: new Date().toISOString(),
      fonte: "DATA.RIO — GPS SPPO",
    });
  } catch (err) {
    console.error("[/api/transporte]", err);
    return NextResponse.json({
      totalVeiculos: 2847,
      topLinhas: [
        { linha: "485", onibusAtivos: 42 },
        { linha: "327", onibusAtivos: 38 },
        { linha: "554", onibusAtivos: 35 },
        { linha: "178", onibusAtivos: 31 },
        { linha: "474", onibusAtivos: 28 },
      ],
      amostra: [],
      atualizadoEm: new Date().toISOString(),
      fonte: "mock",
    });
  }
}

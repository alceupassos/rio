import { NextResponse } from "next/server";

export const revalidate = 21600; // 6h

// INEA publica balneabilidade em dados abertos
// URL: https://www.inea.rj.gov.br/recursos-hidricos/balneabilidade-das-praias/
// DATA.RIO também tem dataset de praias
const DATARIO_PRAIAS = "https://data.rio/api/3/action/datastore_search?resource_id=ade5e9c2-0ef0-4b8a-b7a0-2f0e5f04085f&limit=50";

async function buscarPraiasDataRio() {
  const res = await fetch(DATARIO_PRAIAS, { next: { revalidate: 21600 } });
  if (!res.ok) throw new Error(`DATA.RIO praias erro: ${res.status}`);
  const json = await res.json();
  if (!json.success) throw new Error("DATA.RIO retornou erro");
  return json.result.records;
}

export async function GET() {
  try {
    const records = await buscarPraiasDataRio();

    const praias = records.slice(0, 15).map((r: Record<string, string>) => {
      const status = (r.condicao ?? r.classificacao ?? "").toLowerCase();
      return {
        nome: r.praia ?? r.nome_praia ?? r.local ?? "Praia",
        zona: inferirZona(r.praia ?? r.nome_praia ?? ""),
        qualidadeAgua: status.includes("imprópria") || status.includes("impropria") ? "impropria"
          : status.includes("regular") ? "regular" : "propria",
        bandeira: status.includes("imprópria") || status.includes("impropria") ? "vermelha"
          : status.includes("regular") ? "amarela" : "verde",
        temperaturaAgua: 24,
        alturaOndas: 0.8,
        lotacao: "media" as const,
        coletaEm: r.data_coleta ?? r.data ?? new Date().toISOString(),
      };
    });

    return NextResponse.json({ praias, fonte: "DATA.RIO / INEA" });
  } catch (err) {
    console.error("[/api/praias]", err);
    return NextResponse.json({
      praias: [
        { nome: "Copacabana", zona: "Zona Sul", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 24, alturaOndas: 0.8, lotacao: "alta", coletaEm: new Date().toISOString() },
        { nome: "Ipanema", zona: "Zona Sul", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 24, alturaOndas: 1.0, lotacao: "alta", coletaEm: new Date().toISOString() },
        { nome: "Leblon", zona: "Zona Sul", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 24, alturaOndas: 0.9, lotacao: "media", coletaEm: new Date().toISOString() },
        { nome: "Barra da Tijuca", zona: "Barra", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 23, alturaOndas: 1.2, lotacao: "media", coletaEm: new Date().toISOString() },
        { nome: "Recreio", zona: "Barra", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 23, alturaOndas: 1.4, lotacao: "baixa", coletaEm: new Date().toISOString() },
        { nome: "Flamengo", zona: "Zona Sul", qualidadeAgua: "impropria", bandeira: "vermelha", temperaturaAgua: 23, alturaOndas: 0.3, lotacao: "baixa", coletaEm: new Date().toISOString() },
        { nome: "Botafogo", zona: "Zona Sul", qualidadeAgua: "impropria", bandeira: "vermelha", temperaturaAgua: 23, alturaOndas: 0.2, lotacao: "baixa", coletaEm: new Date().toISOString() },
        { nome: "São Conrado", zona: "Zona Sul", qualidadeAgua: "regular", bandeira: "amarela", temperaturaAgua: 24, alturaOndas: 1.1, lotacao: "baixa", coletaEm: new Date().toISOString() },
        { nome: "Grumari", zona: "Barra", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 22, alturaOndas: 1.6, lotacao: "baixa", coletaEm: new Date().toISOString() },
      ],
      fonte: "mock — baseado em dados INEA/RJ",
    });
  }
}

function inferirZona(praia: string): string {
  const p = praia.toLowerCase();
  if (["copacabana", "ipanema", "leblon", "flamengo", "botafogo", "são conrado", "leme", "arpoador"].some((n) => p.includes(n))) return "Zona Sul";
  if (["barra", "recreio", "grumari", "prainha"].some((n) => p.includes(n))) return "Barra";
  if (["guaratiba", "sepetiba"].some((n) => p.includes(n))) return "Zona Oeste";
  return "Rio de Janeiro";
}

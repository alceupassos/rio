import { NextResponse } from "next/server";

export const revalidate = 1800; // 30 min

const FEEDS = [
  { url: "https://g1.globo.com/rss/g1/rio-de-janeiro/", fonte: "G1 Rio" },
  { url: "https://feeds.folha.uol.com.br/folha/cotidiano/rss091.xml", fonte: "Folha" },
  { url: "https://riotimesonline.com/feed/", fonte: "Rio Times" },
];

function extrairCDATA(xml: string, tag: string): string {
  const r1 = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, "i");
  const r2 = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = xml.match(r1) ?? xml.match(r2);
  return m ? m[1].trim() : "";
}

function parseRSS(xml: string, fonte: string) {
  const items: { titulo: string; resumo: string; link: string; fonte: string; publicadaEm: string; categoria: string }[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let match;
  let idx = 0;
  while ((match = itemRegex.exec(xml)) !== null && idx < 5) {
    const bloco = match[1];
    const titulo = extrairCDATA(bloco, "title");
    const desc = extrairCDATA(bloco, "description").replace(/<[^>]+>/g, "").slice(0, 200);
    const link = extrairCDATA(bloco, "link") || bloco.match(/<link>\s*([^<]+)/)?.[1]?.trim() || "#";
    const data = extrairCDATA(bloco, "pubDate") || extrairCDATA(bloco, "dc:date");
    if (titulo) {
      items.push({
        titulo,
        resumo: desc,
        link,
        fonte,
        publicadaEm: data ? new Date(data).toISOString() : new Date().toISOString(),
        categoria: classificarCategoria(titulo + " " + desc),
      });
      idx++;
    }
  }
  return items;
}

function classificarCategoria(texto: string): string {
  const t = texto.toLowerCase();
  if (t.match(/policia|crime|roubo|tráfico|operação|pm|pmerj|delegacia|segurança|assassin/)) return "seguranca";
  if (t.match(/trânsito|acidente|congestion|via|estrada|rodovia|cet|transporte|metro|brt|onibus/)) return "transito";
  if (t.match(/chuva|clima|alerta|alagamento|deslizamento|calor|temperatura|cor\b/)) return "clima";
  if (t.match(/saude|hospital|dengue|epidemia|vacina|médico|upa|sus/)) return "saude";
  if (t.match(/cultura|festa|show|evento|carnaval|festival|museu|arte/)) return "cultura";
  if (t.match(/prefeito|política|governo|câmara|vereador|eleição/)) return "politica";
  return "geral";
}

export async function GET() {
  const noticias: ReturnType<typeof parseRSS> = [];

  await Promise.allSettled(
    FEEDS.map(async ({ url, fonte }) => {
      try {
        const res = await fetch(url, {
          next: { revalidate: 1800 },
          headers: { "User-Agent": "RioAoVivo/1.0" },
        });
        if (!res.ok) return;
        const xml = await res.text();
        const items = parseRSS(xml, fonte);
        noticias.push(...items);
      } catch (e) {
        console.warn(`Feed ${fonte} falhou:`, e);
      }
    })
  );

  // Ordenar por data, mais recentes primeiro
  noticias.sort((a, b) => new Date(b.publicadaEm).getTime() - new Date(a.publicadaEm).getTime());

  if (noticias.length > 0) {
    return NextResponse.json({
      noticias: noticias.slice(0, 20).map((n, i) => ({ ...n, id: String(i + 1) })),
      fonte: "RSS — G1 Rio, Folha, Rio Times",
    });
  }

  // Mock de fallback
  return NextResponse.json({
    noticias: [
      { id: "1", titulo: "Operação policial reduz criminalidade em 12% na Zona Norte", resumo: "Ação conjunta PM e Civil resultou em 34 prisões.", fonte: "G1 Rio", categoria: "seguranca", link: "#", publicadaEm: new Date(Date.now() - 3600000).toISOString() },
      { id: "2", titulo: "Chuvas previstas para esta tarde no Centro", resumo: "AlertaRio emitiu estágio de Atenção.", fonte: "O Globo", categoria: "clima", link: "#", publicadaEm: new Date(Date.now() - 7200000).toISOString() },
      { id: "3", titulo: "Metrô Rio amplia horário aos fins de semana", resumo: "Linhas 1 e 2 operarão até meia-noite aos domingos.", fonte: "Band Rio", categoria: "transito", link: "#", publicadaEm: new Date(Date.now() - 10800000).toISOString() },
      { id: "4", titulo: "Praias de Copacabana e Ipanema próprias para banho", resumo: "INEA confirma boa qualidade da água.", fonte: "G1 Rio", categoria: "saude", link: "#", publicadaEm: new Date(Date.now() - 14400000).toISOString() },
    ],
    fonte: "mock",
  });
}

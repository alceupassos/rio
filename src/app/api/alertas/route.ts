import { NextResponse } from "next/server";

export const revalidate = 120; // 2 min

// COR.Rio publica RSS e dados abertos. Aqui consumimos o feed RSS público do AlertaRio.
const COR_RSS = "https://cor.rio/feed/";

export async function GET() {
  try {
    const res = await fetch(COR_RSS, {
      next: { revalidate: 120 },
      headers: { "User-Agent": "RioAoVivo/1.0 (portal educacional)" },
    });

    if (!res.ok) throw new Error(`COR.Rio RSS erro: ${res.status}`);

    const xml = await res.text();

    // Parse simples de RSS sem biblioteca
    const items: { titulo: string; descricao: string; link: string; data: string }[] = [];
    const itemRegex = /<item>([\s\S]*?)<\/item>/g;
    let match;
    while ((match = itemRegex.exec(xml)) !== null) {
      const bloco = match[1];
      items.push({
        titulo: extrairTag(bloco, "title"),
        descricao: extrairTag(bloco, "description").replace(/<[^>]+>/g, "").trim(),
        link: extrairTag(bloco, "link"),
        data: extrairTag(bloco, "pubDate"),
      });
    }

    // Detectar estágio global a partir dos títulos
    const estagioGlobal = detectarEstagio(items.map((i) => i.titulo.toLowerCase()));

    const alertas = items.slice(0, 5).map((item, idx) => ({
      id: String(idx + 1),
      estagio: detectarEstagioPorTexto(item.titulo.toLowerCase()),
      descricao: item.titulo,
      detalhes: item.descricao.slice(0, 200),
      link: item.link,
      bairrosAfetados: extrairBairros(item.titulo + " " + item.descricao),
      tipo: detectarTipo(item.titulo.toLowerCase()),
      inicio: new Date(item.data || Date.now()).toISOString(),
    }));

    return NextResponse.json({ alertas, estagioGlobal, fonte: "COR.Rio" });
  } catch (err) {
    console.error("[/api/alertas]", err);
    // Retornar mock em caso de falha
    return NextResponse.json({
      alertas: [
        {
          id: "1",
          estagio: "normal",
          descricao: "Condições climáticas estáveis. COR.Rio sem alertas ativos.",
          bairrosAfetados: [],
          tipo: "chuva",
          inicio: new Date().toISOString(),
        },
      ],
      estagioGlobal: "normal",
      fonte: "mock",
    });
  }
}

function extrairTag(xml: string, tag: string): string {
  const m = xml.match(new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`));
  return m ? (m[1] || m[2] || "").trim() : "";
}

function detectarEstagio(textos: string[]) {
  if (textos.some((t) => t.includes("crise") || t.includes("emergência"))) return "crise";
  if (textos.some((t) => t.includes("alerta"))) return "alerta";
  if (textos.some((t) => t.includes("atenção") || t.includes("atencao"))) return "atencao";
  return "normal";
}

function detectarEstagioPorTexto(texto: string) {
  if (texto.includes("crise")) return "crise";
  if (texto.includes("alerta")) return "alerta";
  if (texto.includes("atenção") || texto.includes("atencao")) return "atencao";
  return "normal";
}

function detectarTipo(texto: string) {
  if (texto.includes("deslizamento") || texto.includes("encosta")) return "deslizamento";
  if (texto.includes("alagamento") || texto.includes("inundação")) return "alagamento";
  if (texto.includes("vento") || texto.includes("rajada")) return "ventania";
  if (texto.includes("calor") || texto.includes("temperatura")) return "calor";
  return "chuva";
}

function extrairBairros(texto: string): string[] {
  const bairrosConhecidos = [
    "Centro", "Copacabana", "Ipanema", "Leblon", "Barra", "Tijuca", "Méier",
    "Madureira", "Botafogo", "Flamengo", "Glória", "Lapa", "Santa Teresa",
    "Ilha do Governador", "Bangu", "Campo Grande", "Santa Cruz", "Realengo",
    "Jacarepaguá", "Recreio", "Penha", "Ramos", "Olaria", "Engenho Novo",
  ];
  return bairrosConhecidos.filter((b) => texto.toLowerCase().includes(b.toLowerCase()));
}

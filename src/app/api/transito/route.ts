import { NextResponse } from "next/server";
import { mockTransito } from "@/lib/mock-data";
import { operacoesUrbanas } from "@/lib/urban-services";

export const revalidate = 120;

export async function GET() {
  return NextResponse.json({
    alertas: mockTransito,
    operacoesImpactandoVias: operacoesUrbanas.filter((operacao) => operacao.ativa && operacao.impactoTransito),
    fonte: "CET-Rio / Radar G1-Waze / monitoramento curado",
    atualizadoEm: new Date().toISOString(),
  });
}

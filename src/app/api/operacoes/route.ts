import { NextResponse } from "next/server";
import { operacoesUrbanas } from "@/lib/urban-services";

export const revalidate = 300;

export async function GET() {
  return NextResponse.json({
    operacoes: operacoesUrbanas,
    ativas: operacoesUrbanas.filter((operacao) => operacao.ativa).length,
    fonte: "Monitoramento curado — operações com impacto urbano e viário",
  });
}

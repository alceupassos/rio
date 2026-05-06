import { NextResponse } from "next/server";
import {
  buildResumoMonitoramento,
  indicadoresMovimento,
  operacoesUrbanas,
  pontosServicoMapa,
  servicosMonitoramento,
} from "@/lib/urban-services";

export const revalidate = 900;

export async function GET() {
  return NextResponse.json({
    resumo: buildResumoMonitoramento(),
    servicos: servicosMonitoramento,
    indicadoresMovimento,
    operacoes: operacoesUrbanas,
    pontosMapa: pontosServicoMapa,
    fonte: "Catálogo curado — CIVITAS, CET-Rio, ISP, 1746, Waze, Base dos Dados",
  });
}

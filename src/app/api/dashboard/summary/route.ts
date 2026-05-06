import { NextResponse } from "next/server";
import { buildResumoMonitoramento } from "@/lib/urban-services";
import { fetchEventos } from "@/lib/event-source";
import { buildImpactoBairrosFromEvents } from "@/lib/risk-impact";

export const dynamic = "force-dynamic";

export async function GET() {
  const resumo = buildResumoMonitoramento();
  const { eventos } = await fetchEventos();
  const agora = Date.now();
  const em24h = agora + 24 * 60 * 60_000;

  const eventosNas24h = eventos.filter((event) => {
    const inicio = new Date(event.startDatetime).getTime();
    return inicio >= agora - 60 * 60_000 && inicio <= em24h;
  });
  const eventosCriticos = eventos.filter(
    (event) => event.expectedImpact === "critico" || event.expectedImpact === "alto"
  );

  const impacto = buildImpactoBairrosFromEvents(eventos);
  const bairrosCriticos = impacto
    .filter((bairro) => bairro.riskLevel === "critico" || bairro.riskLevel === "alto")
    .slice(0, 5);

  return NextResponse.json({
    data: resumo,
    eventos: {
      total: eventos.length,
      proximas24h: eventosNas24h.length,
      criticos: eventosCriticos.length,
      destaques: eventosNas24h.slice(0, 4),
    },
    bairrosCriticos,
    fonte: "Resumo consolidado de monitoramento urbano + agenda de eventos",
  });
}

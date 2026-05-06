import { NextResponse } from "next/server";
import { fetchEventos } from "@/lib/event-source";
import { buildImpactoBairrosFromEvents } from "@/lib/risk-impact";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const isLarge = searchParams.get("is_large");
  const isStreet = searchParams.get("is_street");

  const { eventos, source } = await fetchEventos({
    neighborhood: searchParams.get("neighborhood"),
    since: searchParams.get("since"),
    until: searchParams.get("until"),
    eventType: searchParams.get("event_type"),
    isLarge: isLarge === null ? null : isLarge === "true",
    isStreet: isStreet === null ? null : isStreet === "true",
    status: searchParams.get("status"),
  });
  const impact = buildImpactoBairrosFromEvents(eventos);

  return NextResponse.json({
    impact,
    source,
    fonte:
      "Algoritmo de risco por bairro com crimes (ISP), eventos (" +
      source +
      ") e trânsito agregado",
  });
}

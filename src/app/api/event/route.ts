import { NextResponse } from "next/server";
import { fetchEventos } from "@/lib/event-source";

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

  return NextResponse.json({
    data: eventos,
    total: eventos.length,
    source,
    fonte:
      source === "supabase"
        ? "Tabela event no Supabase"
        : source === "hybrid"
          ? "Supabase + agenda cultural curada (Dancefloor / Songkick)"
          : "Agenda cultural curada (Dancefloor / Songkick)",
  });
}

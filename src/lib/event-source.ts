import "server-only";

import { eventosRio } from "@/lib/urban-services";
import { supabaseAdmin } from "@/lib/supabase-admin";
import type { EventoRio, TipoEventoRio } from "@/types";

export interface EventoFilters {
  neighborhood?: string | null;
  since?: string | null;
  until?: string | null;
  eventType?: string | null;
  isLarge?: boolean | null;
  isStreet?: boolean | null;
  status?: string | null;
}

interface EventRow {
  id: number | string;
  name: string;
  type: string;
  venue: string | null;
  neighborhood: string | null;
  address: string | null;
  latitude: number | string | null;
  longitude: number | string | null;
  start_datetime: string;
  end_datetime: string;
  estimated_attendance: number | null;
  access_type: string | null;
  organizer_name: string | null;
  website_url: string | null;
  ticket_url: string | null;
  is_large: boolean | null;
  is_street: boolean | null;
  status: string | null;
}

const TIPOS_VALIDOS: TipoEventoRio[] = [
  "funk",
  "rock",
  "samba",
  "bloco",
  "carnaval",
  "festival",
  "show",
  "clube",
];

function inferImpacto(row: Pick<EventRow, "is_large" | "is_street" | "type" | "estimated_attendance">): EventoRio["expectedImpact"] {
  const attendance = Number(row.estimated_attendance ?? 0);
  const isFunk = row.type === "funk";
  const isStreet = Boolean(row.is_street);
  const isLarge = Boolean(row.is_large);

  if (attendance >= 15000 || (isFunk && isStreet)) return "critico";
  if (attendance >= 7000 || isLarge) return "alto";
  if (attendance >= 2500 || isStreet) return "medio";
  return "baixo";
}

function rowToEvento(row: EventRow): EventoRio {
  const tipo = (TIPOS_VALIDOS.includes(row.type as TipoEventoRio) ? row.type : "show") as TipoEventoRio;

  return {
    id: `db-${row.id}`,
    name: row.name,
    type: tipo,
    venue: row.venue ?? "",
    neighborhood: row.neighborhood ?? "",
    address: row.address ?? "",
    latitude: Number(row.latitude ?? 0),
    longitude: Number(row.longitude ?? 0),
    startDatetime: row.start_datetime,
    endDatetime: row.end_datetime,
    estimatedAttendance: Number(row.estimated_attendance ?? 0),
    accessType: row.access_type ?? "",
    organizerName: row.organizer_name ?? "",
    websiteUrl: row.website_url ?? undefined,
    ticketUrl: row.ticket_url ?? undefined,
    isLarge: Boolean(row.is_large),
    isStreet: Boolean(row.is_street),
    status: (row.status as EventoRio["status"]) ?? "confirmed",
    expectedImpact: inferImpacto(row),
  };
}

async function fetchFromSupabase(): Promise<EventoRio[] | null> {
  if (!supabaseAdmin) return null;

  try {
    const { data, error } = await supabaseAdmin
      .from("event")
      .select(
        "id, name, type, venue, neighborhood, address, latitude, longitude, start_datetime, end_datetime, estimated_attendance, access_type, organizer_name, website_url, ticket_url, is_large, is_street, status"
      )
      .order("start_datetime", { ascending: true });

    if (error) {
      console.warn("[event-source] supabase error:", error.message);
      return null;
    }

    if (!data || data.length === 0) return [];
    return (data as EventRow[]).map(rowToEvento);
  } catch (err) {
    console.warn("[event-source] supabase fetch failed:", err);
    return null;
  }
}

function dedupKey(event: EventoRio): string {
  const day = event.startDatetime.slice(0, 10);
  return `${event.name.trim().toLowerCase()}|${day}|${event.neighborhood.toLowerCase()}`;
}

function aplicarFiltros(eventos: EventoRio[], filters: EventoFilters): EventoRio[] {
  const dtSince = filters.since ? new Date(filters.since) : null;
  const dtUntil = filters.until ? new Date(filters.until) : null;

  return eventos.filter((event) => {
    if (filters.status && event.status !== filters.status) return false;
    if (!filters.status && event.status !== "confirmed") return false;
    if (filters.neighborhood && event.neighborhood.toLowerCase() !== filters.neighborhood.toLowerCase()) return false;
    if (filters.eventType && event.type !== filters.eventType) return false;
    if (filters.isLarge !== null && filters.isLarge !== undefined && event.isLarge !== filters.isLarge) return false;
    if (filters.isStreet !== null && filters.isStreet !== undefined && event.isStreet !== filters.isStreet) return false;
    if (dtSince && new Date(event.startDatetime) < dtSince) return false;
    if (dtUntil && new Date(event.endDatetime) > dtUntil) return false;
    return true;
  });
}

export async function fetchEventos(filters: EventoFilters = {}): Promise<{
  eventos: EventoRio[];
  source: "supabase" | "curated" | "hybrid";
}> {
  const remoto = await fetchFromSupabase();

  let combinados: EventoRio[];
  let source: "supabase" | "curated" | "hybrid";

  if (remoto && remoto.length > 0) {
    const seen = new Set(remoto.map(dedupKey));
    const adicionaisCurados = eventosRio.filter((event) => !seen.has(dedupKey(event)));
    combinados = [...remoto, ...adicionaisCurados];
    source = adicionaisCurados.length > 0 ? "hybrid" : "supabase";
  } else {
    combinados = [...eventosRio];
    source = "curated";
  }

  combinados.sort(
    (a, b) => new Date(a.startDatetime).getTime() - new Date(b.startDatetime).getTime()
  );

  return { eventos: aplicarFiltros(combinados, filters), source };
}

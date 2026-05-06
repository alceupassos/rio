"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { cn, tempoRelativo } from "@/lib/utils";
import {
  useCamerasAoVivo,
  useEventosRio,
  useImpactoEventos,
} from "@/hooks/useRioData";
import type {
  CameraAoVivo,
  EventoRio,
  ImpactoBairro,
  TipoEventoRio,
} from "@/types";

const MapaRio = dynamic(() => import("@/components/MapaRio"), { ssr: false });

const TIPOS: { value: TipoEventoRio | ""; label: string }[] = [
  { value: "", label: "Todos os tipos" },
  { value: "funk", label: "Funk" },
  { value: "samba", label: "Samba" },
  { value: "show", label: "Show" },
  { value: "festival", label: "Festival" },
  { value: "bloco", label: "Bloco de rua" },
  { value: "carnaval", label: "Carnaval" },
  { value: "rock", label: "Rock" },
  { value: "clube", label: "Clube" },
];

const PERIODOS = [
  { value: "24h", label: "Próximas 24h" },
  { value: "7d", label: "Próximos 7 dias" },
  { value: "30d", label: "Próximos 30 dias" },
  { value: "all", label: "Toda a agenda" },
] as const;

const TYPE_EMOJI: Record<string, string> = {
  funk: "🎶",
  rock: "🎸",
  samba: "🥁",
  bloco: "🎭",
  carnaval: "🎊",
  festival: "🎪",
  show: "🎤",
  clube: "🪩",
};

const IMPACT_BADGE: Record<EventoRio["expectedImpact"], string> = {
  critico: "bg-red-100 text-red-700",
  alto: "bg-orange-100 text-orange-700",
  medio: "bg-yellow-100 text-yellow-700",
  baixo: "bg-emerald-100 text-emerald-700",
};

function periodoToParams(periodo: (typeof PERIODOS)[number]["value"]) {
  if (periodo === "all") return null;
  const horas = periodo === "24h" ? 24 : periodo === "7d" ? 24 * 7 : 24 * 30;
  const since = new Date().toISOString();
  const until = new Date(Date.now() + horas * 60 * 60_000).toISOString();
  return { since, until };
}

function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EventosPage() {
  const [tipo, setTipo] = useState<TipoEventoRio | "">("");
  const [bairro, setBairro] = useState("");
  const [periodo, setPeriodo] = useState<(typeof PERIODOS)[number]["value"]>("7d");
  const [apenasGrandes, setApenasGrandes] = useState(false);
  const [apenasRua, setApenasRua] = useState(false);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (tipo) params.set("event_type", tipo);
    if (bairro.trim()) params.set("neighborhood", bairro.trim());
    const periodoParams = periodoToParams(periodo);
    if (periodoParams) {
      params.set("since", periodoParams.since);
      params.set("until", periodoParams.until);
    }
    if (apenasGrandes) params.set("is_large", "true");
    if (apenasRua) params.set("is_street", "true");
    return params.toString();
  }, [tipo, bairro, periodo, apenasGrandes, apenasRua]);

  const { eventos, total, fonte } = useEventosRio(query);
  const { impact } = useImpactoEventos();
  const { cameras } = useCamerasAoVivo();

  const eventosTipados: EventoRio[] = eventos;
  const impactTipado: ImpactoBairro[] = impact;
  const camerasTipadas: CameraAoVivo[] = cameras;

  const totalPublico = eventosTipados.reduce(
    (acc, event) => acc + (event.estimatedAttendance ?? 0),
    0
  );
  const eventosCriticos = eventosTipados.filter(
    (event) => event.expectedImpact === "critico"
  ).length;
  const eventosGrandes = eventosTipados.filter((event) => event.isLarge).length;

  const bairrosCriticos = new Set(
    impactTipado
      .filter((bairro) => bairro.riskLevel === "critico" || bairro.riskLevel === "alto")
      .map((bairro) => bairro.neighborhood)
  );
  const camerasProximas = camerasTipadas.filter((camera) =>
    bairrosCriticos.has(camera.bairro)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-800">🎉 Eventos & Festas</h1>
          <p className="text-sm text-slate-500">
            Funk, shows, blocos, festivais e carnaval com impacto urbano calculado por bairro · {fonte}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 font-bold">
            {total} eventos na seleção
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Eventos confirmados", valor: total, cor: "text-[#0A3D3D]", bg: "bg-teal-50" },
          { label: "Público total estimado", valor: totalPublico.toLocaleString("pt-BR"), cor: "text-purple-700", bg: "bg-purple-50" },
          { label: "Eventos críticos", valor: eventosCriticos, cor: "text-red-700", bg: "bg-red-50" },
          { label: "Grandes / massa", valor: eventosGrandes, cor: "text-orange-700", bg: "bg-orange-50" },
        ].map((card) => (
          <div key={card.label} className={cn("rounded-2xl p-4", card.bg)}>
            <p className="text-xs text-slate-500 mb-1">{card.label}</p>
            <p className={cn("text-3xl font-bold", card.cor)}>{card.valor}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
        <p className="font-bold text-sm text-slate-700 mb-3">Filtros</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value as TipoEventoRio | "")}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
          >
            {TIPOS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <input
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            placeholder="Bairro (ex: Lapa)"
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
          />

          <select
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value as typeof periodo)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white"
          >
            {PERIODOS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <div className="flex items-center gap-3 text-sm">
            <label className="flex items-center gap-2 text-slate-600">
              <input
                type="checkbox"
                checked={apenasGrandes}
                onChange={(e) => setApenasGrandes(e.target.checked)}
              />
              Grandes
            </label>
            <label className="flex items-center gap-2 text-slate-600">
              <input
                type="checkbox"
                checked={apenasRua}
                onChange={(e) => setApenasRua(e.target.checked)}
              />
              Rua
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-4">
          {eventosTipados.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center text-sm text-slate-500">
              Nenhum evento encontrado com os filtros atuais.
            </div>
          )}

          {eventosTipados.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-2xl leading-none">{TYPE_EMOJI[event.type] ?? "📍"}</span>
                    <h3 className="font-heading font-bold text-slate-800 truncate">{event.name}</h3>
                    <span className={cn("text-[10px] font-bold px-2 py-1 rounded-full", IMPACT_BADGE[event.expectedImpact])}>
                      {event.expectedImpact}
                    </span>
                    {event.isLarge && (
                      <span className="text-[10px] px-2 py-1 rounded-full bg-orange-100 text-orange-700 font-bold">
                        massa
                      </span>
                    )}
                    {event.isStreet && (
                      <span className="text-[10px] px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 font-bold">
                        rua
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mb-1">
                    {event.venue} · {event.neighborhood}
                  </p>
                  <p className="text-xs text-slate-500">
                    Início {formatDateTime(event.startDatetime)} · {tempoRelativo(event.startDatetime)} · Público estimado {event.estimatedAttendance.toLocaleString("pt-BR")}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-2">
                    Organizador: {event.organizerName} · Acesso: {event.accessType}
                  </p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  {event.ticketUrl && (
                    <a
                      href={event.ticketUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-white bg-[#00A878] hover:bg-[#0A3D3D] transition px-3 py-1.5 rounded-full text-center"
                    >
                      Ingresso ↗
                    </a>
                  )}
                  {event.websiteUrl && (
                    <a
                      href={event.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#00A878] hover:text-[#0A3D3D] transition"
                    >
                      Site oficial ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden" style={{ height: 360 }}>
            <MapaRio
              mode="events-only"
              events={eventosTipados}
              cameras={camerasTipadas}
              containerId="mapa-eventos"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
              <p className="font-bold text-sm text-slate-700">Impacto por bairro</p>
            </div>
            <div className="divide-y divide-slate-50 max-h-72 overflow-y-auto">
              {impactTipado.slice(0, 6).map((bairro) => (
                <div key={bairro.neighborhood} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700">{bairro.neighborhood}</p>
                    <span
                      className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full",
                        bairro.riskLevel === "critico"
                          ? "bg-red-100 text-red-700"
                          : bairro.riskLevel === "alto"
                            ? "bg-orange-100 text-orange-700"
                            : bairro.riskLevel === "medio"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-emerald-100 text-emerald-700"
                      )}
                    >
                      {bairro.riskLevel}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-2 text-[10px] text-slate-500">
                    <div><span className="block text-slate-700 font-bold">{bairro.crimeCount}</span>crimes</div>
                    <div><span className="block text-slate-700 font-bold">{bairro.activeEvents}</span>eventos</div>
                    <div><span className="block text-slate-700 font-bold">{bairro.heavyTrafficCount}</span>trânsito</div>
                    <div><span className="block text-slate-700 font-bold">{bairro.riskScore}</span>score</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {camerasProximas.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                <p className="font-bold text-sm text-slate-700">Câmeras próximas a eventos críticos</p>
              </div>
              <div className="divide-y divide-slate-50 max-h-60 overflow-y-auto">
                {camerasProximas.map((camera) => (
                  <a
                    key={camera.id}
                    href={camera.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 hover:bg-slate-50 transition"
                  >
                    <p className="text-xs font-semibold text-slate-700">📷 {camera.nome}</p>
                    <p className="text-[10px] text-slate-500 mt-1">{camera.bairro} · {camera.origem}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

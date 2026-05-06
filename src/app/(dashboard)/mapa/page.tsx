"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import {
  useCamerasAoVivo,
  useCrimeMap,
  useEventosRio,
  useImpactoEventos,
  useMonitoramento,
  useOperacoesUrbanas,
  useTransito,
  useTransporte,
} from "@/hooks/useRioData";
import { cn, tempoRelativo, transitoCorBg, transitoLabel } from "@/lib/utils";
import type { AlertaTransito, CameraAoVivo, CrimeMapPoint, EventoRio, ImpactoBairro, MapaRioMode, OperacaoPolicial } from "@/types";

const MapaRio = dynamic(() => import("@/components/MapaRio"), { ssr: false });

const MODOS: { value: MapaRioMode; label: string }[] = [
  { value: "full", label: "Completo" },
  { value: "events-only", label: "Eventos & câmeras" },
  { value: "risk-heatmap", label: "Risco por bairro" },
];

export default function MapaPage() {
  const [mode, setMode] = useState<MapaRioMode>("full");
  const { alertas } = useTransito();
  const { gps } = useTransporte();
  const { cameras } = useCamerasAoVivo();
  const { crimes } = useCrimeMap();
  const { eventos } = useEventosRio();
  const { impact } = useImpactoEventos();
  const { operacoes } = useOperacoesUrbanas();
  const { pontosMapa } = useMonitoramento();
  const impactTipado: ImpactoBairro[] = impact;

  const congestionados = alertas.filter((a: AlertaTransito) => a.status === "congestionado" || a.status === "parado");
  const lentos = alertas.filter((a: AlertaTransito) => a.status === "lento");
  const crimesCriticos = crimes.filter((crime: CrimeMapPoint) => crime.risk === "alto" || crime.risk === "critico");

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading font-bold text-2xl text-slate-800">🗺️ Mapa & Trânsito</h1>
        <p className="text-sm text-slate-500">
          Mapa interativo · {gps?.totalVeiculos ?? "—"} ônibus ativos · Fonte: DATA.RIO · CET-Rio
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-slate-500">Modo:</span>
        {MODOS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setMode(opt.value)}
            className={cn(
              "text-xs font-semibold px-3 py-1.5 rounded-full transition",
              mode === opt.value
                ? "bg-[#00A878] text-white shadow"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Mapa */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden" style={{ height: 520 }}>
          <MapaRio
            cameras={cameras}
            crimes={crimes}
            events={eventos}
            servicePoints={pontosMapa}
            operacoes={operacoes}
            impacto={impactTipado}
            mode={mode}
          />
        </div>

        {/* Painel lateral */}
        <div className="space-y-4">
          {/* Resumo */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-orange-50 rounded-2xl p-3 text-center">
              <p className="text-2xl font-bold text-orange-600">{congestionados.length}</p>
              <p className="text-xs text-orange-700">Vias congestionadas</p>
            </div>
            <div className="bg-yellow-50 rounded-2xl p-3 text-center">
              <p className="text-2xl font-bold text-yellow-600">{lentos.length}</p>
              <p className="text-xs text-yellow-700">Trânsito lento</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
              <p className="font-bold text-sm text-slate-700">Eventos & Câmeras ao Vivo</p>
            </div>
            <div className="divide-y divide-slate-50 max-h-72 overflow-y-auto">
              {eventos.slice(0, 3).map((event: EventoRio) => (
                <div key={event.id} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700 truncate">{event.name}</p>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      event.expectedImpact === "critico"
                        ? "bg-red-100 text-red-700"
                        : event.expectedImpact === "alto"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-yellow-100 text-yellow-700"
                    )}>
                      {event.expectedImpact}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{event.neighborhood} · {event.type} · {event.estimatedAttendance.toLocaleString("pt-BR")} pessoas</p>
                </div>
              ))}
              {cameras.slice(0, 2).map((camera: CameraAoVivo) => (
                <a key={camera.id} href={camera.url} target="_blank" rel="noopener noreferrer" className="block px-4 py-3 bg-slate-50 hover:bg-slate-100 transition">
                  <p className="text-xs font-semibold text-slate-700">📷 {camera.nome}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{camera.bairro} · {camera.origem}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Lista de ocorrências */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
              <p className="font-bold text-sm text-slate-700">Ocorrências de Trânsito</p>
            </div>
            <div className="divide-y divide-slate-50 max-h-80 overflow-y-auto">
              {alertas.map((alerta: AlertaTransito, i: number) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <span className={cn("w-2 h-2 rounded-full shrink-0",
                    alerta.status === "livre" ? "bg-emerald-500" :
                    alerta.status === "lento" ? "bg-yellow-500" :
                    alerta.status === "congestionado" ? "bg-orange-500" : "bg-red-600"
                  )} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{alerta.via}</p>
                    {alerta.causa && <p className="text-[10px] text-slate-400 truncate">{alerta.causa}</p>}
                    {alerta.extensaoKm && <p className="text-[10px] text-slate-400">{alerta.extensaoKm}km afetados</p>}
                  </div>
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0", transitoCorBg(alerta.status))}>
                    {transitoLabel(alerta.status)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
              <p className="font-bold text-sm text-slate-700">Hotspots & Operações</p>
            </div>
            <div className="divide-y divide-slate-50 max-h-72 overflow-y-auto">
              {crimesCriticos.slice(0, 4).map((crime: CrimeMapPoint) => (
                <div key={crime.id} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700">{crime.neighborhood}</p>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      crime.risk === "critico" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                    )}>
                      {crime.risk}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{crime.type}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{crime.source} · {tempoRelativo(crime.dateTime)}</p>
                </div>
              ))}
              {operacoes.filter((operacao: OperacaoPolicial) => operacao.ativa).slice(0, 2).map((operacao: OperacaoPolicial) => (
                <div key={operacao.id} className="px-4 py-3 bg-red-50/40">
                  <p className="text-xs font-semibold text-slate-700">🚨 {operacao.regiao}</p>
                  <p className="text-[10px] text-slate-500 mt-1">{operacao.tipo}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Legenda */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
            <p className="text-xs font-bold text-slate-700 mb-3">Legenda do Mapa</p>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0" /> Praia própria para banho</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500 shrink-0" /> Praia imprópria</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-500 shrink-0" /> Hotspot criminal / evento urbano</div>
              <div className="flex items-center gap-2"><span className="text-base">📷</span> Câmera / webcam ao vivo</div>
              <div className="flex items-center gap-2"><span className="text-base">🎤</span> Evento / show / bloco / funk</div>
              <div className="flex items-center gap-2"><span className="text-base">🚇</span> Estação de Metrô</div>
              <div className="flex items-center gap-2"><span className="text-base">🚃</span> VLT</div>
              <div className="flex items-center gap-2"><span className="text-base">⛴️</span> Terminal de Barcas</div>
              <div className="flex items-center gap-2"><span className="text-base">🎥</span> Serviço urbano monitorado</div>
              <div className="flex items-center gap-2"><span className="text-base">🚨</span> Operação ativa</div>
              <div className="flex items-center gap-2"><span className="text-base">✝</span> Cristo Redentor</div>
            </div>
            <p className="text-[10px] text-slate-400 mt-3">Mapa base: OpenStreetMap</p>
          </div>
        </div>
      </div>
    </div>
  );
}

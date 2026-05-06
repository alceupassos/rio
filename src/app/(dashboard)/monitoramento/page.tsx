"use client";

import { useState } from "react";
import Link from "next/link";
import { cn, nivelRiscoCorBg, nivelRiscoLabel, tempoRelativo } from "@/lib/utils";
import { useCamerasAoVivo, useCrimeMap, useMonitoramento, useOperacoesUrbanas } from "@/hooks/useRioData";
import type { CameraAoVivo, CrimeMapPoint, IndicadorMovimento, OperacaoPolicial, ServicoMonitoramento } from "@/types";
import CameraModal from "@/components/camera/CameraModal";
import {
  Cctv, Radio, Shield, TrendingUp, TrendingDown, Minus, Activity,
  ExternalLink, Circle, Lock, Tag, MapPin, AlertTriangle,
  ChevronRight, Database
} from "lucide-react";

const categoriaCor: Record<string, string> = {
  seguranca:  "bg-[#FF4757]/10 text-[#FF4757] border-[#FF4757]/30",
  transito:   "bg-[#FF6B35]/10 text-[#FF6B35] border-[#FF6B35]/30",
  dados:      "bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/30",
  atendimento:"bg-[#00D896]/10 text-[#00D896] border-[#00D896]/30",
  economia:   "bg-[#A78BFA]/10 text-[#A78BFA] border-[#A78BFA]/30",
  percepcao:  "bg-white/10 text-white/40 border-white/15",
};

const disponibilidadeLabel: Record<string, string> = {
  publico:       "Acesso público",
  institucional: "Uso institucional",
  parceiro:      "Parceria",
  setorial:      "Setorial",
};

const cameraStatusIcon: Record<string, React.ElementType> = {
  online:     Circle,
  referencia: ExternalLink,
  privada:    Lock,
};

const cameraStatusColor: Record<string, string> = {
  online:     "text-[#00D896]",
  referencia: "text-[#FCD34D]",
  privada:    "text-white/25",
};

const categoriaLabel: Record<string, string> = {
  orla:     "Orla",
  transito: "Trânsito",
  evento:   "Eventos",
  turismo:  "Turismo",
};

export default function MonitoramentoPage() {
  const [cameraAtiva, setCameraAtiva] = useState<CameraAoVivo | null>(null);

  const { resumo, servicos, indicadoresMovimento, fonte } = useMonitoramento();
  const { cameras } = useCamerasAoVivo();
  const { crimes } = useCrimeMap();
  const { operacoes } = useOperacoesUrbanas();

  const crimesCriticos = crimes.filter(
    (c: CrimeMapPoint) => c.risk === "critico" || c.risk === "alto"
  );

  return (
    <>
      <CameraModal camera={cameraAtiva} onClose={() => setCameraAtiva(null)} />

      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold text-white/25 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-mono-data)" }}>
              DATA.RIO · GEO.RIO · ISP
            </p>
            <h1 className="text-2xl font-bold text-white leading-tight" style={{ fontFamily: "var(--font-heading-display)" }}>
              Monitoramento &amp; Inteligência
            </h1>
            <p className="text-sm text-white/35 mt-1">
              Serviços urbanos, inteligência territorial, mobilidade e atividade econômica
            </p>
          </div>
          <Link
            href="/eventos"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#00D896] border border-[#00D896]/30 hover:bg-[#00D896]/10 transition px-4 py-2 rounded-md"
          >
            Eventos &amp; festas <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Serviços ao vivo",        valor: resumo.servicosAoVivo,         Icon: Radio,          accent: "border-l-[#00D896]",  val_color: "text-[#00D896]" },
            { label: "Fontes oficiais",          valor: resumo.fontesOficiais,          Icon: Database,       accent: "border-l-[#38BDF8]",  val_color: "text-[#38BDF8]" },
            { label: "Operações ativas",         valor: resumo.operacoesAtivas,         Icon: Shield,         accent: "border-l-[#FF4757]",  val_color: "text-[#FF4757]" },
            { label: "Índice médio movim.",      valor: resumo.indiceMovimentoMedio,    Icon: Activity,       accent: "border-l-[#A78BFA]",  val_color: "text-[#A78BFA]" },
          ].map(({ label, valor, Icon, accent, val_color }) => (
            <div key={label} className={cn("cmd-panel border-l-2 px-4 py-3", accent)}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className={cn("w-3.5 h-3.5", val_color)} />
                <p className="text-[9px] text-white/30 uppercase tracking-[0.15em]" style={{ fontFamily: "var(--font-mono-data)" }}>{label}</p>
              </div>
              <p className={cn("text-3xl font-bold", val_color)} style={{ fontFamily: "var(--font-heading-display)" }}>{valor}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* Catálogo de serviços */}
          <div className="xl:col-span-2 cmd-panel relative">
            <div className="cmd-panel-accent bg-[#38BDF8]" />
            <div className="pl-5 pr-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
              <div>
                <p className="text-[9px] font-medium text-white/30 uppercase tracking-[0.18em]" style={{ fontFamily: "var(--font-mono-data)" }}>
                  {fonte}
                </p>
                <p className="text-sm font-bold text-white mt-0.5" style={{ fontFamily: "var(--font-heading-display)" }}>
                  Catálogo de Serviços Integrados
                </p>
              </div>
              <Link href="/mapa" className="text-[10px] font-semibold text-[#00D896] hover:text-white transition flex items-center gap-1">
                Ver no mapa <MapPin className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {servicos.map((servico: ServicoMonitoramento) => (
                <div key={servico.id} className="px-4 pl-5 py-3 flex flex-col md:flex-row md:items-start gap-3 hover:bg-white/[0.02] transition">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <p className="text-xs font-bold text-white/80">{servico.nome}</p>
                      <span className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider", categoriaCor[servico.categoria])}>
                        <Tag className="inline w-2 h-2 mr-0.5" />{servico.categoria}
                      </span>
                      <span className="text-[8px] px-1.5 py-0.5 rounded border border-white/10 text-white/30 uppercase tracking-wider">
                        {disponibilidadeLabel[servico.disponibilidade]}
                      </span>
                      {servico.tempoReal && (
                        <span className="text-[8px] px-1.5 py-0.5 rounded border border-[#00D896]/30 bg-[#00D896]/10 text-[#00D896] font-bold uppercase tracking-wider flex items-center gap-1">
                          <Circle className="w-1.5 h-1.5 animate-pulse" /> Tempo real
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-white/40 mb-1.5 leading-relaxed">{servico.descricao}</p>
                    <p className="text-[9px] text-white/25 mb-2" style={{ fontFamily: "var(--font-mono-data)" }}>
                      Órgão: {servico.orgao} · Cobertura: {servico.cobertura}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {servico.usos.map((uso: string) => (
                        <span key={uso} className="text-[8px] px-1.5 py-0.5 rounded border border-white/[0.07] bg-white/[0.03] text-white/30">
                          {uso}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={servico.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-white/30 hover:text-[#00D896] transition"
                  >
                    <ExternalLink className="w-3 h-3" /> Abrir fonte
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar de dados */}
          <div className="space-y-4">

            {/* Câmeras */}
            <div className="cmd-panel relative">
              <div className="cmd-panel-accent bg-[#00D896]" />
              <div className="pl-5 pr-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cctv className="w-4 h-4 text-[#00D896]" />
                  <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-heading-display)" }}>Câmeras &amp; Webcams</p>
                </div>
                <span className="text-[9px] text-white/25" style={{ fontFamily: "var(--font-mono-data)" }}>{cameras.length} câmeras</span>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {cameras.map((camera: CameraAoVivo) => {
                  const SIcon = cameraStatusIcon[camera.status];
                  return (
                    <button
                      key={camera.id}
                      onClick={() => setCameraAtiva(camera)}
                      className="w-full text-left flex items-start gap-3 px-4 pl-5 py-2.5 hover:bg-white/[0.03] transition group"
                    >
                      <SIcon className={cn("w-3 h-3 mt-0.5 shrink-0", cameraStatusColor[camera.status],
                        camera.status === "online" && "animate-pulse"
                      )} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-white/70 group-hover:text-white/90 transition truncate">{camera.nome}</p>
                        <p className="text-[9px] text-white/30 mt-0.5" style={{ fontFamily: "var(--font-mono-data)" }}>
                          {camera.bairro} · {categoriaLabel[camera.categoria]}
                        </p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-white/15 group-hover:text-white/40 shrink-0 mt-0.5 transition" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Indicadores de movimento */}
            <div className="cmd-panel relative">
              <div className="cmd-panel-accent bg-[#A78BFA]" />
              <div className="pl-5 pr-4 py-3 border-b border-white/[0.06]">
                <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-heading-display)" }}>Movimento &amp; Ocupação</p>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {indicadoresMovimento.map((item: IndicadorMovimento) => (
                  <div key={item.id} className="px-4 pl-5 py-2.5 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white/70 truncate">{item.recorte}</p>
                      <p className="text-[9px] text-white/30">{item.segmento}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-lg font-bold text-white leading-none" style={{ fontFamily: "var(--font-heading-display)" }}>{item.indice}</p>
                      <span className={cn("flex items-center gap-0.5 justify-end text-[9px] font-bold mt-0.5",
                        item.tendencia === "alta" ? "text-[#00D896]" :
                        item.tendencia === "queda" ? "text-[#FF4757]" : "text-white/30"
                      )}>
                        {item.tendencia === "alta" ? <TrendingUp className="w-2.5 h-2.5" /> :
                          item.tendencia === "queda" ? <TrendingDown className="w-2.5 h-2.5" /> :
                            <Minus className="w-2.5 h-2.5" />}
                        {item.variacaoSemanal > 0 ? "+" : ""}{item.variacaoSemanal}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Operações */}
            <div className="cmd-panel relative">
              <div className="cmd-panel-accent bg-[#FF4757]" />
              <div className="pl-5 pr-4 py-3 border-b border-white/[0.06]">
                <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-heading-display)" }}>Operações Urbanas</p>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {operacoes.map((op: OperacaoPolicial) => (
                  <div key={op.id} className="px-4 pl-5 py-2.5 flex items-start gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full mt-1.5 shrink-0", op.ativa ? "bg-[#FF4757] animate-pulse" : "bg-white/20")} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-semibold text-white/70 truncate">{op.regiao}</p>
                        <span className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded border",
                          op.ativa ? "bg-[#FF4757]/15 text-[#FF4757] border-[#FF4757]/25" : "bg-white/5 text-white/25 border-white/10"
                        )}>
                          {op.ativa ? "Ativa" : "Encerrada"}
                        </span>
                      </div>
                      <p className="text-[9px] text-white/35 mt-0.5">{op.tipo}</p>
                      <p className="text-[8px] text-white/20 mt-0.5" style={{ fontFamily: "var(--font-mono-data)" }}>
                        {op.impactoTransito ? "Impacto viário" : "Sem impacto viário"} · {tempoRelativo(op.inicio)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hotspots criminais */}
            <div className="cmd-panel relative">
              <div className="cmd-panel-accent bg-[#FF6B35]" />
              <div className="pl-5 pr-4 py-3 border-b border-white/[0.06] flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-[#FF6B35]" />
                <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-heading-display)" }}>Hotspots</p>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {crimesCriticos.slice(0, 6).map((crime: CrimeMapPoint) => (
                  <div key={crime.id} className="px-4 pl-5 py-2 flex items-center gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white/70 truncate">{crime.neighborhood}</p>
                      <p className="text-[9px] text-white/30" style={{ fontFamily: "var(--font-mono-data)" }}>{crime.type} · {tempoRelativo(crime.dateTime)}</p>
                    </div>
                    <span className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded border", nivelRiscoCorBg(crime.risk))}>
                      {nivelRiscoLabel(crime.risk)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

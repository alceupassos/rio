"use client";

import Link from "next/link";
import WidgetClima from "@/components/widgets/WidgetClima";
import WidgetAlertas from "@/components/widgets/WidgetAlertas";
import WidgetTransporte from "@/components/widgets/WidgetTransporte";
import WidgetSeguranca from "@/components/widgets/WidgetSeguranca";
import WidgetPraias from "@/components/widgets/WidgetPraias";
import WidgetTransito from "@/components/widgets/WidgetTransito";
import WidgetQualidadeAr from "@/components/widgets/WidgetQualidadeAr";
import WidgetEmergencia from "@/components/widgets/WidgetEmergencia";
import WidgetNoticias from "@/components/widgets/WidgetNoticias";
import {
  useClima, useAlertas, useTransporte, useSeguranca,
  usePraias, useQualidadeAr, useNoticias, useTransito, useEmergencia,
  useDashboardSummary,
} from "@/hooks/useRioData";
import type { EventoRio, ImpactoBairro } from "@/types";
import { tempoRelativo } from "@/lib/utils";
import { CalendarDays, ChevronRight, Radio } from "lucide-react";

export default function DashboardPage() {
  const { clima, previsao } = useClima();
  const { alertas, estagioGlobal } = useAlertas();
  const { linhas } = useTransporte();
  const { dados: seguranca } = useSeguranca();
  const { praias } = usePraias();
  const { qualidade } = useQualidadeAr();
  const { noticias } = useNoticias();
  const { alertas: transito } = useTransito();
  const { servicos } = useEmergencia();
  const { eventos: resumoEventos, bairrosCriticos } = useDashboardSummary();
  const destaques: EventoRio[] = resumoEventos.destaques ?? [];
  const bairros: ImpactoBairro[] = bairrosCriticos ?? [];

  return (
    <div className="space-y-3">
      {/* Header */}
      <div
        className="flex items-end justify-between pt-1 pb-2"
        style={{ borderBottom: "1px solid var(--panel-divider)" }}
      >
        <div>
          <p
            className="text-[10px] tracking-[0.2em] uppercase mb-1"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
          >
            Centro de Operações Rio
          </p>
          <h1
            className="text-2xl font-bold leading-none"
            style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}
          >
            Rio ao Vivo
          </h1>
        </div>
        <div className="flex items-center gap-2 text-[10px]">
          <Radio className="w-3 h-3" style={{ color: "var(--rio-teal)" }} />
          <span
            className="font-medium tracking-wider"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--rio-teal)" }}
          >
            {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
          </span>
        </div>
      </div>

      {/* Event Banner */}
      <Link
        href="/eventos"
        className="flex items-center justify-between rounded-lg px-4 py-3 transition-all group"
        style={{
          background: "var(--panel-bg)",
          border: "1px solid var(--panel-border)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "var(--rio-teal-border)";
          e.currentTarget.style.background = "var(--panel-hover)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--panel-border)";
          e.currentTarget.style.background = "var(--panel-bg)";
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-8 h-8 rounded"
            style={{
              background: "var(--rio-teal-bg)",
              border: "1px solid var(--rio-teal-border)",
            }}
          >
            <CalendarDays className="w-4 h-4" style={{ color: "var(--rio-teal)" }} />
          </div>
          <div>
            <p
              className="text-[10px] uppercase tracking-wider mb-0.5"
              style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
            >
              Agenda · Próximas 24h
            </p>
            <p className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>
              <span style={{ fontFamily: "var(--font-mono-data)", color: "var(--rio-teal)" }}>
                {resumoEventos.proximas24h ?? 0}
              </span>{" "}
              eventos
              {(resumoEventos.criticos ?? 0) > 0 && (
                <span style={{ marginLeft: "0.5rem", color: "var(--rio-yellow)" }}>
                  · {resumoEventos.criticos} com impacto alto
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {destaques.slice(0, 2).map((event: EventoRio) => (
            <div key={event.id} className="hidden md:block text-right">
              <p className="text-xs font-semibold leading-tight" style={{ color: "var(--text-primary)" }}>
                {event.name}
              </p>
              <p className="text-[10px]" style={{ color: "var(--text-faint)" }}>
                {event.neighborhood} · {tempoRelativo(event.startDatetime)}
              </p>
            </div>
          ))}
          {bairros.length > 0 && (
            <div
              className="hidden md:block pl-3"
              style={{ borderLeft: "1px solid var(--panel-divider)" }}
            >
              <p className="text-[10px]" style={{ color: "var(--text-faint)" }}>Impacto em</p>
              <p className="text-[10px] font-medium" style={{ color: "var(--text-secondary)" }}>
                {bairros.slice(0, 2).map((b: ImpactoBairro) => b.neighborhood).join(", ")}
              </p>
            </div>
          )}
          <ChevronRight className="w-4 h-4 transition" style={{ color: "var(--text-faint)" }} />
        </div>
      </Link>

      {/* Row 1: Clima + Alertas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <WidgetClima clima={clima} previsao={previsao} />
        <WidgetAlertas alertas={alertas} estagioGlobal={estagioGlobal as "normal" | "atencao" | "alerta" | "crise"} />
      </div>

      {/* Row 2: Transporte (2/3) + Trânsito (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2">
          <WidgetTransporte linhas={linhas} />
        </div>
        <WidgetTransito alertas={transito} />
      </div>

      {/* Row 3: Segurança */}
      <WidgetSeguranca dados={seguranca} />

      {/* Row 4: Praias + Qualidade Ar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <WidgetPraias praias={praias} />
        <WidgetQualidadeAr dados={qualidade} />
      </div>

      {/* Row 5: Emergência + Notícias */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <WidgetEmergencia servicos={servicos} />
        <WidgetNoticias noticias={noticias} />
      </div>
    </div>
  );
}

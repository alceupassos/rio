"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
import { CalendarDays, ChevronRight, Radio, TrendingUp, Users, Thermometer, Waves } from "lucide-react";

function AnimatedCounter({ target, duration = 1800 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setValue(target);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return <>{value.toLocaleString("pt-BR")}</>;
}

const kpiCards = [
  {
    icon: Users,
    label: "Turistas / Ano",
    value: 6000000,
    suffix: "+",
    unit: "",
    gradient: "linear-gradient(135deg, #00FFB3, #38D4F5)",
    glow: "rgba(0,255,179,0.3)",
    href: "/monitoramento",
  },
  {
    icon: Thermometer,
    label: "Temperatura Atual",
    value: 28,
    suffix: "°C",
    unit: "",
    gradient: "linear-gradient(135deg, #FF7D4D, #FFD166)",
    glow: "rgba(255,125,77,0.3)",
    href: "/clima",
  },
  {
    icon: Waves,
    label: "Praias Monitoradas",
    value: 23,
    suffix: "",
    unit: "praias",
    gradient: "linear-gradient(135deg, #38D4F5, #BF8BFA)",
    glow: "rgba(56,212,245,0.3)",
    href: "/praias",
  },
  {
    icon: TrendingUp,
    label: "Índice de Ocupação",
    value: 87,
    suffix: "%",
    unit: "",
    gradient: "linear-gradient(135deg, #BF8BFA, #FF7D4D)",
    glow: "rgba(191,139,250,0.3)",
    href: "/monitoramento",
  },
];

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
    <div className="space-y-4">

      {/* ═══════════════════════════════════════════════════
          HERO HEADER — Cidade Maravilhosa
      ═══════════════════════════════════════════════════ */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #040A14 0%, #060E1C 50%, #040C18 100%)",
          border: "1px solid rgba(0,255,179,0.1)",
          padding: "28px 32px",
          minHeight: 140,
        }}
      >
        {/* Animated background orbs */}
        <div style={{
          position: "absolute", top: -40, right: 60,
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,255,179,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: -60, right: -20,
          width: 280, height: 280, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56,212,245,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Skyline SVG decoration */}
        <svg
          viewBox="0 0 400 90"
          style={{
            position: "absolute", right: 0, bottom: 0,
            width: 380, height: 90, opacity: 0.06,
            pointerEvents: "none",
          }}
          fill="currentColor"
        >
          <rect x="0"   y="50" width="18" height="40"/>
          <rect x="22"  y="35" width="14" height="55"/>
          <rect x="40"  y="45" width="20" height="45"/>
          <rect x="64"  y="25" width="12" height="65"/>
          <rect x="80"  y="40" width="16" height="50"/>
          <rect x="100" y="30" width="22" height="60"/>
          <rect x="126" y="48" width="14" height="42"/>
          <rect x="144" y="20" width="10" height="70"/>
          <rect x="158" y="38" width="18" height="52"/>
          <rect x="180" y="28" width="24" height="62"/>
          <rect x="208" y="42" width="16" height="48"/>
          <rect x="228" y="15" width="12" height="75"/>
          <rect x="244" y="35" width="20" height="55"/>
          <rect x="268" y="50" width="14" height="40"/>
          <rect x="286" y="32" width="18" height="58"/>
          <rect x="308" y="44" width="22" height="46"/>
          <rect x="334" y="22" width="16" height="68"/>
          <rect x="354" y="38" width="20" height="52"/>
          <rect x="378" y="46" width="22" height="44"/>
        </svg>

        <div className="relative" style={{ zIndex: 1 }}>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-3">
                <Radio className="w-3 h-3" style={{ color: "#00FFB3" }} />
                <span style={{
                  fontSize: "0.62rem", fontFamily: "var(--font-mono-data)",
                  color: "#00FFB3", letterSpacing: "0.2em", fontWeight: 700,
                  textTransform: "uppercase",
                }}>
                  Centro de Operações Rio · Transmissão ao Vivo
                </span>
              </div>

              {/* Title */}
              <h1 style={{
                fontFamily: "var(--font-heading-display)",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: 900, lineHeight: 1.05,
                letterSpacing: "-1.5px", color: "#EEF2FF",
              }}>
                Rio{" "}
                <span style={{
                  background: "linear-gradient(135deg, #00FFB3 0%, #38D4F5 60%, #BF8BFA 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                  ao Vivo
                </span>
              </h1>

              <p style={{
                color: "rgba(255,255,255,0.4)", fontSize: "0.85rem",
                marginTop: 8, maxWidth: 440, lineHeight: 1.6,
              }}>
                Monitoramento inteligente em tempo real da Cidade Maravilhosa — clima, segurança, transporte, praias e muito mais.
              </p>
            </div>

            {/* Date + quick stats */}
            <div className="flex items-center gap-3 flex-wrap">
              <div style={{
                padding: "10px 16px", borderRadius: 12,
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
              }}>
                <p style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-mono-data)", letterSpacing: "0.1em" }}>
                  {new Date().toLocaleDateString("pt-BR", { weekday: "long" }).toUpperCase()}
                </p>
                <p style={{
                  fontSize: "1.05rem", fontWeight: 700, fontFamily: "var(--font-mono-data)",
                  background: "linear-gradient(135deg, #00FFB3, #38D4F5)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  letterSpacing: "0.05em",
                }}>
                  {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════
          KPI STATS ROW
      ═══════════════════════════════════════════════════ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpiCards.map(({ icon: Icon, label, value, suffix, unit, gradient, glow, href }) => (
          <Link
            key={label}
            href={href}
            className="cmd-panel group"
            style={{ padding: "18px 20px", display: "block", textDecoration: "none" }}
          >
            <div className="flex items-start justify-between mb-3">
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: gradient.replace("135deg", "135deg").replace(")", ", 0.15)").replace("linear-gradient", "linear-gradient"),
                display: "flex", alignItems: "center", justifyContent: "center",
                border: `1px solid ${glow.replace("0.3", "0.3")}`,
              }}>
                <Icon className="w-4 h-4" style={{ color: gradient.includes("00FFB3") ? "#00FFB3" : gradient.includes("FF7D4D") ? "#FF7D4D" : gradient.includes("38D4F5") ? "#38D4F5" : "#BF8BFA" }} />
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "rgba(255,255,255,0.3)" }} />
            </div>

            <div style={{
              fontSize: "1.8rem", fontWeight: 900, lineHeight: 1,
              fontFamily: "var(--font-mono-data)",
              background: gradient,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              letterSpacing: "-1px",
              textShadow: "none",
              filter: `drop-shadow(0 0 20px ${glow})`,
            }}>
              <AnimatedCounter target={value} />
              {suffix}
            </div>
            {unit && (
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", marginTop: 2, fontFamily: "var(--font-mono-data)" }}>
                {unit}
              </div>
            )}
            <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", marginTop: 6, fontWeight: 500 }}>
              {label}
            </div>
          </Link>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════
          EVENT BANNER
      ═══════════════════════════════════════════════════ */}
      <Link
        href="/eventos"
        className="flex items-center justify-between rounded-xl px-5 py-3.5 transition-all group"
        style={{
          background: "rgba(255,209,102,0.06)",
          border: "1px solid rgba(255,209,102,0.15)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,209,102,0.3)";
          e.currentTarget.style.background = "rgba(255,209,102,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,209,102,0.15)";
          e.currentTarget.style.background = "rgba(255,209,102,0.06)";
        }}
      >
        <div className="flex items-center gap-3">
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: "rgba(255,209,102,0.12)",
            border: "1px solid rgba(255,209,102,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <CalendarDays className="w-4 h-4" style={{ color: "#FFD166" }} />
          </div>
          <div>
            <p style={{
              fontSize: "0.6rem", textTransform: "uppercase", letterSpacing: "0.18em",
              fontFamily: "var(--font-mono-data)", color: "rgba(255,255,255,0.3)", marginBottom: 2,
            }}>
              Agenda · Próximas 24h
            </p>
            <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>
              <span style={{ fontFamily: "var(--font-mono-data)", color: "#FFD166" }}>
                {resumoEventos.proximas24h ?? 0}
              </span>{" "}
              eventos programados
              {(resumoEventos.criticos ?? 0) > 0 && (
                <span style={{ marginLeft: 8, color: "#FF7D4D", fontSize: "0.8rem" }}>
                  · {resumoEventos.criticos} com impacto alto
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {destaques.slice(0, 2).map((event: EventoRio) => (
            <div key={event.id} className="hidden md:block text-right">
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>
                {event.name}
              </p>
              <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.35)" }}>
                {event.neighborhood} · {tempoRelativo(event.startDatetime)}
              </p>
            </div>
          ))}
          {bairros.length > 0 && (
            <div className="hidden md:block pl-3" style={{ borderLeft: "1px solid rgba(255,255,255,0.08)" }}>
              <p style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.3)" }}>Impacto em</p>
              <p style={{ fontSize: "0.68rem", fontWeight: 500, color: "rgba(255,255,255,0.55)" }}>
                {bairros.slice(0, 2).map((b: ImpactoBairro) => b.neighborhood).join(", ")}
              </p>
            </div>
          )}
          <ChevronRight className="w-4 h-4" style={{ color: "rgba(255,255,255,0.3)" }} />
        </div>
      </Link>

      {/* ═══════════════════════════════════════════════════
          WIDGETS GRID
      ═══════════════════════════════════════════════════ */}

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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pb-6">
        <WidgetEmergencia servicos={servicos} />
        <WidgetNoticias noticias={noticias} />
      </div>
    </div>
  );
}

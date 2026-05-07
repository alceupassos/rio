"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Bus, CloudSun, Shield, Map,
  Waves, AlertTriangle, Newspaper, Activity, CalendarDays,
} from "lucide-react";

const navItems = [
  { href: "/",              label: "Visão Geral",  icon: LayoutDashboard, accent: "#00FFB3" },
  { href: "/clima",         label: "Clima",        icon: CloudSun,        accent: "#38D4F5" },
  { href: "/mapa",          label: "Mapa Ao Vivo", icon: Map,             accent: "#BF8BFA" },
  { href: "/transporte",    label: "Transporte",   icon: Bus,             accent: "#00FFB3" },
  { href: "/noticias",      label: "Notícias",     icon: Newspaper,       accent: "#BF8BFA" },
  { href: "/seguranca",     label: "Segurança",    icon: Shield,          accent: "#FF3B5C" },
  { href: "/monitoramento", label: "Inteligência", icon: Activity,        accent: "#FFD166" },
  { href: "/eventos",       label: "Eventos",      icon: CalendarDays,    accent: "#FF7D4D" },
  { href: "/praias",        label: "Praias",       icon: Waves,           accent: "#38D4F5" },
  { href: "/emergencia",    label: "Emergência",   icon: AlertTriangle,   accent: "#FF3B5C" },
];

function accentRgb(hex: string): string {
  const map: Record<string, string> = {
    "#00FFB3": "0,255,179",
    "#38D4F5": "56,212,245",
    "#FF3B5C": "255,59,92",
    "#FFD166": "255,209,102",
    "#FF7D4D": "255,125,77",
    "#BF8BFA": "191,139,250",
  };
  return map[hex] ?? "0,255,179";
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed inset-y-0 left-0 z-40 flex flex-col"
      style={{
        width: "216px",
        background: "linear-gradient(180deg, #040A12 0%, #050C16 100%)",
        borderRight: "1px solid rgba(0,255,179,0.08)",
        boxShadow: "4px 0 32px rgba(0,0,0,0.6), 1px 0 0 rgba(0,255,179,0.04)",
      }}
    >
      {/* ── Logo / City Header ── */}
      <div
        className="px-5 pt-6 pb-5 relative overflow-hidden"
        style={{ borderBottom: "1px solid rgba(0,255,179,0.08)" }}
      >
        {/* Ambient glow */}
        <div style={{
          position: "absolute", top: -20, left: -20,
          width: 130, height: 130, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,255,179,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Live indicator */}
        <div className="flex items-center gap-1.5 mb-3" style={{ position: "relative", zIndex: 1 }}>
          <span style={{
            width: 6, height: 6, borderRadius: "50%", background: "#00FFB3",
            boxShadow: "0 0 8px #00FFB3, 0 0 20px rgba(0,255,179,0.5)",
            display: "inline-block", animation: "pulse-dot 2s ease-in-out infinite",
          }} />
          <span style={{
            fontSize: "0.6rem", fontFamily: "var(--font-mono-data)",
            color: "#00FFB3", letterSpacing: "0.15em", fontWeight: 600,
            textTransform: "uppercase",
          }}>
            AO VIVO
          </span>
        </div>

        {/* City name */}
        <h1 style={{
          fontFamily: "var(--font-heading-display)", fontSize: "1.45rem",
          fontWeight: 800, lineHeight: 1.1, color: "#EEF2FF",
          letterSpacing: "-0.5px", position: "relative", zIndex: 1,
        }}>
          Rio de<br />
          <span style={{
            background: "linear-gradient(135deg, #00FFB3 0%, #38D4F5 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Janeiro
          </span>
        </h1>

        <p style={{
          fontSize: "0.63rem", marginTop: 6, fontWeight: 500,
          letterSpacing: "0.18em", textTransform: "uppercase",
          fontFamily: "var(--font-mono-data)", color: "rgba(255,255,255,0.22)",
          position: "relative", zIndex: 1,
        }}>
          22.91°S · 43.17°W
        </p>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto py-3 no-scrollbar">
        <p style={{
          fontSize: "0.58rem", fontFamily: "var(--font-mono-data)",
          color: "rgba(255,255,255,0.18)", letterSpacing: "0.22em",
          textTransform: "uppercase", padding: "6px 20px 8px", fontWeight: 600,
        }}>
          Módulos
        </p>

        {navItems.map(({ href, label, icon: Icon, accent }) => {
          const active = pathname === href;
          const rgb = accentRgb(accent);

          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative"
              style={active ? {
                background: `linear-gradient(90deg, rgba(${rgb},0.14) 0%, rgba(${rgb},0.04) 100%)`,
                color: accent,
              } : {
                color: "rgba(255,255,255,0.36)",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.background = `rgba(${rgb},0.06)`;
                  e.currentTarget.style.color = "rgba(255,255,255,0.72)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255,255,255,0.36)";
                }
              }}
            >
              {/* Active left bar */}
              {active && (
                <span style={{
                  position: "absolute", left: 0, top: "50%",
                  transform: "translateY(-50%)",
                  width: 3, height: "55%", borderRadius: "0 2px 2px 0",
                  background: accent, boxShadow: `0 0 8px ${accent}44`,
                }} />
              )}

              <Icon
                className="w-4 h-4 shrink-0"
                style={{
                  color: active ? accent : "inherit",
                  filter: active ? `drop-shadow(0 0 4px ${accent}88)` : "none",
                  transition: "all 0.2s",
                }}
              />
              <span className="truncate" style={{ fontSize: "0.81rem" }}>{label}</span>

              {active && (
                <span style={{
                  marginLeft: "auto", width: 5, height: 5, borderRadius: "50%",
                  background: accent, boxShadow: `0 0 6px ${accent}`,
                  flexShrink: 0,
                }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Footer / System Status ── */}
      <div className="px-5 py-4" style={{ borderTop: "1px solid rgba(0,255,179,0.07)" }}>
        <div className="flex items-center justify-between mb-2.5">
          <span style={{
            fontSize: "0.58rem", fontFamily: "var(--font-mono-data)",
            color: "rgba(255,255,255,0.18)", letterSpacing: "0.15em", textTransform: "uppercase",
          }}>
            Sistema
          </span>
          <span style={{
            fontSize: "0.58rem", fontFamily: "var(--font-mono-data)",
            color: "#00FFB3", letterSpacing: "0.1em", fontWeight: 600,
          }}>
            ONLINE
          </span>
        </div>

        {[{ label: "API", value: 98 }, { label: "Dados", value: 100 }].map(({ label, value }) => (
          <div key={label} className="flex items-center gap-2 mb-1.5">
            <span style={{
              fontSize: "0.57rem", fontFamily: "var(--font-mono-data)",
              color: "rgba(255,255,255,0.18)", width: 26, flexShrink: 0,
            }}>{label}</span>
            <div style={{
              flex: 1, height: 2, borderRadius: 1,
              background: "rgba(255,255,255,0.07)", overflow: "hidden",
            }}>
              <div style={{
                height: "100%", width: `${value}%`, borderRadius: 1,
                background: "linear-gradient(90deg, #00FFB3, #38D4F5)",
                boxShadow: "0 0 6px rgba(0,255,179,0.5)",
              }} />
            </div>
            <span style={{
              fontSize: "0.57rem", fontFamily: "var(--font-mono-data)",
              color: "#00FFB3", width: 22, textAlign: "right",
            }}>{value}%</span>
          </div>
        ))}

        <p style={{
          fontSize: "0.57rem", fontFamily: "var(--font-mono-data)",
          color: "rgba(255,255,255,0.13)", marginTop: 10, letterSpacing: "0.08em",
        }}>
          COR · SMAC · ISP · 2026
        </p>
      </div>
    </aside>
  );
}

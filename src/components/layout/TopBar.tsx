"use client";

import { useState, useEffect } from "react";
import { Search, RefreshCw, Bell, Settings, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const estagioConfig = {
  normal:  { label: "Normal",  color: "#00FFB3", bg: "rgba(0,255,179,0.1)",  border: "rgba(0,255,179,0.2)"  },
  atencao: { label: "Atenção", color: "#FFD166", bg: "rgba(255,209,102,0.1)", border: "rgba(255,209,102,0.2)" },
  alerta:  { label: "Alerta",  color: "#FF7D4D", bg: "rgba(255,125,77,0.1)", border: "rgba(255,125,77,0.2)"  },
  crise:   { label: "Crise",   color: "#FF3B5C", bg: "rgba(255,59,92,0.1)",  border: "rgba(255,59,92,0.2)"   },
};

interface TopBarProps {
  estagio?: "normal" | "atencao" | "alerta" | "crise";
}

export default function TopBar({ estagio = "normal" }: TopBarProps) {
  const [hora, setHora] = useState("");
  const [data, setData] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [alertCount] = useState(3);

  const cfg = estagioConfig[estagio];

  useEffect(() => {
    function atualizar() {
      const agora = new Date();
      setHora(agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      setData(agora.toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short" }));
    }
    atualizar();
    const timer = setInterval(atualizar, 1000);
    return () => clearInterval(timer);
  }, []);

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
    window.location.reload();
  }

  return (
    <header
      className="fixed top-0 right-0 z-30 h-14 flex items-center px-5 gap-4"
      style={{
        left: "216px",
        background: "linear-gradient(90deg, rgba(4,8,16,0.97) 0%, rgba(5,10,20,0.96) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(0,255,179,0.08)",
        boxShadow: "0 1px 0 rgba(0,255,179,0.04), 0 4px 24px rgba(0,0,0,0.4)",
      }}
    >
      {/* ── Status badge ── */}
      <div
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg shrink-0"
        style={{
          background: cfg.bg, border: `1px solid ${cfg.border}`,
        }}
      >
        <span style={{
          width: 6, height: 6, borderRadius: "50%", background: cfg.color,
          boxShadow: `0 0 6px ${cfg.color}`,
          animation: "pulse-dot 2s ease-in-out infinite",
          display: "inline-block",
        }} />
        <span style={{
          fontSize: "0.65rem", fontFamily: "var(--font-mono-data)",
          color: cfg.color, fontWeight: 700, letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}>
          {cfg.label}
        </span>
      </div>

      {/* ── Search ── */}
      <div className="flex-1 max-w-sm relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
          style={{ color: "rgba(0,255,179,0.4)" }}
        />
        <input
          type="text"
          placeholder="Buscar no portal..."
          className="w-full h-9 pl-9 pr-3 rounded-lg text-sm transition focus:outline-none"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(0,255,179,0.12)",
            color: "rgba(255,255,255,0.7)",
            fontFamily: "var(--font-inter)",
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = "rgba(0,255,179,0.35)";
            e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,255,179,0.08)";
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = "rgba(0,255,179,0.12)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>

      {/* ── Clock ── */}
      <div
        className="shrink-0 flex items-center gap-3 px-3 py-1.5 rounded-lg"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <Zap className="w-3 h-3" style={{ color: "#00FFB3" }} />
        <div className="text-center">
          <p style={{
            fontSize: "0.6rem", color: "rgba(255,255,255,0.28)",
            fontFamily: "var(--font-mono-data)", letterSpacing: "0.1em",
          }}>
            {data}
          </p>
          <p style={{
            fontSize: "0.9rem", fontWeight: 700, lineHeight: 1.2,
            fontFamily: "var(--font-mono-data)",
            background: "linear-gradient(135deg, #00FFB3, #38D4F5)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            letterSpacing: "0.05em",
          }}>
            {hora}
          </p>
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="ml-auto flex items-center gap-1.5 shrink-0">
        <ThemeToggle />

        {/* Notifications */}
        <button
          className="relative flex items-center justify-center w-8 h-8 rounded-lg transition"
          style={{ border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)" }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(0,255,179,0.08)";
            e.currentTarget.style.borderColor = "rgba(0,255,179,0.2)";
            e.currentTarget.style.color = "#00FFB3";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
            e.currentTarget.style.color = "rgba(255,255,255,0.4)";
          }}
          title="Notificações"
        >
          <Bell className="w-3.5 h-3.5" />
          {alertCount > 0 && (
            <span style={{
              position: "absolute", top: -3, right: -3,
              width: 14, height: 14, borderRadius: "50%",
              background: "#FF3B5C", border: "2px solid #040A12",
              fontSize: "0.5rem", fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "white", fontFamily: "var(--font-mono-data)",
            }}>
              {alertCount}
            </span>
          )}
        </button>

        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-medium transition"
          style={{ border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)" }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(0,255,179,0.08)";
            e.currentTarget.style.borderColor = "rgba(0,255,179,0.2)";
            e.currentTarget.style.color = "#00FFB3";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
            e.currentTarget.style.color = "rgba(255,255,255,0.4)";
          }}
          title="Atualizar"
        >
          <RefreshCw className={cn("w-3.5 h-3.5", refreshing && "animate-spin")} />
          <span className="hidden sm:inline">Atualizar</span>
        </button>

        {/* Settings */}
        <button
          className="flex items-center justify-center w-8 h-8 rounded-lg transition"
          style={{ border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)" }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "rgba(255,255,255,0.06)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
            e.currentTarget.style.color = "rgba(255,255,255,0.7)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
            e.currentTarget.style.color = "rgba(255,255,255,0.4)";
          }}
          title="Configurações"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}

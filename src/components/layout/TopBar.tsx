"use client";

import { useState, useEffect } from "react";
import { Search, RefreshCw, Bell, Settings, Grid3X3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

interface TopBarProps {
  estagio?: "normal" | "atencao" | "alerta" | "crise";
}

export default function TopBar({ estagio = "normal" }: TopBarProps) {
  const [hora, setHora] = useState("");
  const [data, setData] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    function atualizar() {
      const agora = new Date();
      setHora(
        agora.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
      setData(
        agora.toLocaleDateString("en-US", {
          weekday: "short",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      );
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
        left: "200px",
        background: "var(--topbar-bg)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--topbar-border)",
      }}
    >
      {/* Search — matches model: prominent centered search bar */}
      <div className="flex-1 max-w-md relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5"
          style={{ color: "var(--input-placeholder)" }}
        />
        <input
          type="text"
          placeholder="Enter your city"
          className="w-full h-9 pl-9 pr-3 rounded-full text-sm transition focus:outline-none focus:ring-2"
          style={{
            background: "var(--input-bg)",
            border: "1px solid var(--input-border)",
            color: "var(--input-text)",
            fontFamily: "var(--font-inter)",
          }}
        />
        {/* Location pin button */}
        <button
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full transition"
          style={{ color: "var(--text-muted)" }}
          title="Usar localização atual"
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
        </button>
      </div>

      {/* Date + Time — matches model "Tue 22 Jan 2025 / 01:31:25 AM" */}
      <div
        className="shrink-0 flex flex-col items-center text-center px-4 py-1 rounded"
        style={{ background: "var(--panel-header-bg)", border: "1px solid var(--panel-border)" }}
      >
        <p className="text-[10px] leading-none" style={{ color: "var(--text-muted)" }}>
          {data}
        </p>
        <p
          className="text-base font-bold leading-tight tabular-nums mt-0.5"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-primary)" }}
        >
          {hora}
        </p>
      </div>

      {/* Actions — matches model: Refresh | Grid | Settings */}
      <div className="ml-auto flex items-center gap-1 shrink-0">
        <ThemeToggle />

        <button
          onClick={handleRefresh}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition"
          style={{
            color: "var(--text-secondary)",
            border: "1px solid var(--panel-border)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--btn-ghost-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          title="Refresh"
        >
          <RefreshCw className={cn("w-3.5 h-3.5", refreshing && "animate-spin")} />
          <span className="hidden sm:inline text-xs">Refresh</span>
        </button>

        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition"
          style={{
            color: "var(--text-secondary)",
            border: "1px solid var(--panel-border)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--btn-ghost-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          title="Grid view"
        >
          <Grid3X3 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline text-xs">Grid</span>
        </button>

        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm font-medium transition"
          style={{
            color: "var(--text-secondary)",
            border: "1px solid var(--panel-border)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--btn-ghost-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          title="Settings"
        >
          <Settings className="w-3.5 h-3.5" />
          <span className="hidden sm:inline text-xs">Settings</span>
        </button>
      </div>
    </header>
  );
}

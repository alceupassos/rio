"use client";

import { Car } from "lucide-react";
import { cn, transitoCorBg, transitoLabel } from "@/lib/utils";
import type { AlertaTransito } from "@/types";

interface Props {
  alertas: AlertaTransito[];
}

export default function WidgetTransito({ alertas }: Props) {
  const congestionados = alertas.filter(
    (a) => a.status === "congestionado" || a.status === "parado"
  ).length;

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: "var(--rio-orange)" }} />

      {/* Header */}
      <div
        className="card-header-orange pl-5 pr-4 pt-4 pb-3 flex items-center justify-between"
      >
        <div>
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
          >
            CET-Rio · Waze for Cities
          </p>
          <div className="flex items-center gap-2 mt-1">
            <Car className="w-4 h-4" style={{ color: "var(--rio-orange)" }} />
            <p
              className="text-sm font-bold"
              style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}
            >
              Principais Vias
            </p>
          </div>
        </div>
        {congestionados > 0 && (
          <div className="text-center">
            <p
              className="text-3xl font-black stat-gradient-orange leading-none"
              style={{ fontFamily: "var(--font-mono-data)" }}
            >
              {congestionados}
            </p>
            <p className="text-[9px] mt-0.5" style={{ color: "var(--text-muted)" }}>
              congestionada{congestionados > 1 ? "s" : ""}
            </p>
          </div>
        )}
      </div>

      {/* Lista de vias */}
      <div>
        {alertas.map((alerta, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-4 pl-5 py-2.5 transition"
            style={{ borderBottom: "1px solid var(--panel-divider)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--panel-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <div className="flex-1 min-w-0">
              <p
                className="text-xs font-semibold truncate"
                style={{ color: "var(--text-primary)" }}
              >
                {alerta.via}
              </p>
              {alerta.causa && (
                <p className="text-[10px] truncate" style={{ color: "var(--text-faint)" }}>
                  {alerta.causa}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {alerta.extensaoKm && (
                <span
                  className="text-[10px]"
                  style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-muted)" }}
                >
                  {alerta.extensaoKm}km
                </span>
              )}
              <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", transitoCorBg(alerta.status))}>
                {transitoLabel(alerta.status)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-2.5" style={{ background: "var(--panel-header-bg)", borderTop: "1px solid var(--panel-divider)" }}>
        <p
          className="text-[10px] text-center"
          style={{ color: "var(--text-faint)" }}
        >
          Fonte: CET-Rio · Waze for Cities · Atualizado há 3 min
        </p>
      </div>
    </div>
  );
}

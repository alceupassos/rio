"use client";

import { Wind } from "lucide-react";
import { aqiLabel } from "@/lib/utils";
import type { QualidadeAr } from "@/types";

interface Props {
  dados: QualidadeAr;
}

const poluentes = [
  { key: "pm25", label: "PM2.5", unidade: "μg/m³", limite: 25 },
  { key: "pm10", label: "PM10",  unidade: "μg/m³", limite: 50 },
  { key: "o3",   label: "O₃",   unidade: "μg/m³", limite: 100 },
  { key: "no2",  label: "NO₂",  unidade: "μg/m³", limite: 40 },
  { key: "so2",  label: "SO₂",  unidade: "μg/m³", limite: 20 },
  { key: "co",   label: "CO",   unidade: "mg/m³", limite: 10 },
] as const;

const aqiCssColor: Record<string, string> = {
  bom:          "var(--rio-teal)",
  moderado:     "var(--rio-yellow)",
  ruim:         "var(--rio-orange)",
  "muito-ruim": "var(--rio-red)",
  pessimo:      "var(--rio-purple)",
};

const barCssColor = (pct: number) => {
  if (pct < 60) return "var(--rio-teal)";
  if (pct < 90) return "var(--rio-yellow)";
  return "var(--rio-red)";
};

export default function WidgetQualidadeAr({ dados }: Props) {
  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: aqiCssColor[dados.nivel] }} />

      {/* Header */}
      <div className="pl-5 pr-4 pt-4 pb-3" style={{ borderBottom: "1px solid var(--panel-divider)" }}>
        <p className="text-[9px] font-medium uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
          MonitorAr-Rio · SMAC · DATA.RIO
        </p>
        <div className="flex items-center justify-between mt-2">
          <div>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-bold leading-none" style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
                {dados.aqi}
              </p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>AQI</p>
            </div>
            <p className="text-sm font-bold mt-1" style={{ color: aqiCssColor[dados.nivel] }}>
              {aqiLabel(dados.nivel)}
            </p>
          </div>
          <div className="text-right">
            <Wind className="w-7 h-7 ml-auto mb-1" style={{ color: "var(--text-faint)" }} />
            <p className="text-[9px]" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-muted)" }}>{dados.estacao}</p>
            <p className="text-[9px]" style={{ color: "var(--text-faint)" }}>Atualizado 1h atrás</p>
          </div>
        </div>
      </div>

      {/* Poluentes */}
      <div className="px-4 pl-5 py-3">
        <p className="text-[9px] font-medium uppercase tracking-[0.18em] mb-3"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
          Poluentes Monitorados
        </p>
        <div className="grid grid-cols-3 gap-2">
          {poluentes.map(({ key, label, unidade, limite }) => {
            const valor = dados[key] as number;
            const pct = Math.min(Math.round((valor / limite) * 100), 100);
            return (
              <div key={key} className="rounded p-2.5"
                style={{ background: "var(--panel-header-bg)", border: "1px solid var(--panel-border)" }}>
                <p className="text-[9px] font-bold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>{label}</p>
                <p className="text-sm font-bold mt-0.5" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-primary)" }}>{valor}</p>
                <p className="text-[8px] mb-1.5" style={{ color: "var(--text-faint)" }}>{unidade}</p>
                <div className="h-0.5 rounded-full overflow-hidden" style={{ background: "var(--panel-border)" }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${pct}%`, background: barCssColor(pct) }}
                  />
                </div>
                <p className="text-[8px] mt-1" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>{pct}% limite</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

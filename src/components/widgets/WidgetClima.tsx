"use client";

import { Thermometer, Wind, Droplets, Sun, CloudRain, Gauge, RefreshCw, CloudSun, CloudLightning } from "lucide-react";
import type { ClimaAtual, PrevisaoClima } from "@/types";

interface Props {
  clima: ClimaAtual;
  previsao: PrevisaoClima[];
}

const uvLabel = (uv: number) => {
  if (uv <= 2) return { label: "Baixo",     cssColor: "var(--rio-teal)" };
  if (uv <= 5) return { label: "Moderado",  cssColor: "var(--rio-yellow)" };
  if (uv <= 7) return { label: "Alto",      cssColor: "var(--rio-orange)" };
  if (uv <= 10) return { label: "Muito Alto", cssColor: "var(--rio-red)" };
  return { label: "Extremo", cssColor: "var(--rio-purple)" };
};

const condicaoIcon = (c: string) => {
  const lc = c.toLowerCase();
  if (lc.includes("tempestade")) return CloudLightning;
  if (lc.includes("chuva")) return CloudRain;
  if (lc.includes("nublado")) return CloudSun;
  return Sun;
};

const diaAbrev = (data: string) => {
  const d = new Date(data);
  return d.toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "").toUpperCase();
};

export default function WidgetClima({ clima, previsao }: Props) {
  const uv = uvLabel(clima.indiceUV);

  const metrica = [
    { icon: Droplets,    key: "humidade" as const,          label: "Humidity",    fmt: (v: number) => `${v}%`,                                     cssColor: "var(--rio-blue)" },
    { icon: Gauge,       key: "pressao" as const,           label: "Pressure",    fmt: (v: number) => `${v.toFixed(2)}in.Hg`,                      cssColor: "var(--text-muted)" },
    { icon: CloudRain,   key: "precipitacao" as const,      label: "Rainfall",    fmt: (v: number) => `${v} mm/h`,                                  cssColor: "var(--rio-blue)" },
    { icon: Wind,        key: "velocidadeVento" as const,   label: "Wind Speed",  fmt: (v: number, c: ClimaAtual) => `${v} km/h ${c.direcaoVento}`, cssColor: "var(--rio-teal)" },
    { icon: Thermometer, key: "sensacaoTermica" as const,   label: "Feels Like",  fmt: (v: number) => `${v}°C`,                                    cssColor: "var(--rio-orange)" },
    { icon: Sun,         key: "indiceUV" as const,          label: "UV Index",    fmt: (v: number) => `${v} — ${uvLabel(v).label}`,                cssColor: uv.cssColor },
  ];

  return (
    <div className="cmd-panel relative">
      {/* Gradient accent bar — blue-teal gradient */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ background: "linear-gradient(180deg, var(--accent-clima) 0%, var(--rio-teal) 100%)" }}
      />

      {/* Header with gradient wash */}
      <div
        className="card-header-blue pl-5 pr-4 pt-4 pb-4"
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
            >
              Weather Station
            </p>
            <p className="text-sm font-medium mt-0.5" style={{ color: "var(--text-muted)" }}>
              Estação Meteorológica · SMAC
            </p>
          </div>
          <button
            className="p-1.5 rounded transition"
            style={{ color: "var(--text-faint)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--panel-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>

        {/* Temperature + today badge */}
        <div className="flex items-end gap-4">
          <div
            className="flex items-center justify-center w-16 h-16 rounded-xl"
            style={{
              background: "linear-gradient(135deg, var(--rio-teal-bg) 0%, var(--rio-blue-bg) 100%)",
              border: "1px solid var(--rio-teal-border)",
            }}
          >
            <span className="text-3xl font-bold stat-gradient-teal" style={{ fontFamily: "var(--font-heading-display)" }}>
              {clima.temperatura}°
            </span>
          </div>
          <div className="pb-1">
            <div
              className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-full mb-1"
              style={{
                background: "linear-gradient(90deg, var(--rio-teal-bg), var(--rio-blue-bg))",
                border: "1px solid var(--rio-teal-border)",
                color: "var(--rio-teal)",
              }}
            >
              Today
            </div>
            <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
              {clima.condicao}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
              Sensação {clima.sensacaoTermica}°C
            </p>
            <p className="text-xs font-medium mt-0.5" style={{ color: uv.cssColor }}>
              UV {clima.indiceUV} — {uv.label}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics grid — with gradient tinted icons */}
      <div className="grid grid-cols-3 gap-px" style={{ background: "var(--panel-divider)" }}>
        {metrica.map(({ icon: Icon, key, label, fmt, cssColor }) => (
          <div
            key={key}
            className="px-3 py-3 flex flex-col gap-1 transition"
            style={{ background: "var(--panel-bg)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--panel-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--panel-bg)")}
          >
            <div className="flex items-center gap-1.5">
              <Icon className="w-3 h-3 shrink-0" style={{ color: cssColor }} />
              <p
                className="text-[9px] uppercase tracking-wider"
                style={{ color: "var(--text-faint)" }}
              >
                {label}
              </p>
            </div>
            <p
              className="text-sm font-bold"
              style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-primary)" }}
            >
              {key === "velocidadeVento" ? fmt(clima[key], clima) : fmt(clima[key] as number)}
            </p>
            <p className="text-[9px]" style={{ color: "var(--text-faint)" }}>
              Normal
            </p>
          </div>
        ))}
      </div>

      {/* Forecast — gradient highlight on selected day */}
      <div className="px-5 py-3">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em] mb-2.5"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
        >
          Weather Forecast · 5 dias
        </p>
        <div className="flex gap-1.5">
          {previsao.slice(0, 5).map((dia, i) => {
            const Icon = condicaoIcon(dia.condicao);
            const isToday = i === 0;
            return (
              <div
                key={dia.data}
                className="flex-1 flex flex-col items-center gap-1 rounded-lg py-2.5"
                style={
                  isToday
                    ? {
                        background: "linear-gradient(180deg, var(--rio-teal-bg) 0%, transparent 100%)",
                        border: "1px solid var(--rio-teal-border)",
                      }
                    : {
                        background: "var(--panel-header-bg)",
                        border: "1px solid var(--panel-border)",
                      }
                }
              >
                <p
                  className="text-[9px] font-bold uppercase tracking-wider"
                  style={{ color: isToday ? "var(--rio-teal)" : "var(--text-faint)" }}
                >
                  {diaAbrev(dia.data)}
                </p>
                <Icon className="w-4 h-4 my-0.5" style={{ color: isToday ? "var(--rio-teal)" : "var(--accent-clima)" }} />
                <p
                  className="text-sm font-bold"
                  style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-primary)" }}
                >
                  {dia.tempMax}°
                </p>
                <p
                  className="text-[10px]"
                  style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-muted)" }}
                >
                  {dia.tempMin}°
                </p>
                {dia.precipitacaoChance > 30 && (
                  <p className="text-[9px] font-medium" style={{ color: "var(--rio-blue)" }}>
                    {dia.precipitacaoChance}%
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

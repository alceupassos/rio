"use client";

import { Shield, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { cn, nivelRiscoCorBg, nivelRiscoLabel } from "@/lib/utils";
import type { IndiceSeguranca } from "@/types";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface Props {
  dados: IndiceSeguranca[];
}

const nivelAccentCss: Record<string, string> = {
  baixo:   "var(--rio-teal)",
  medio:   "var(--rio-yellow)",
  alto:    "var(--rio-orange)",
  critico: "var(--rio-red)",
};

export default function WidgetSeguranca({ dados }: Props) {
  const chartData = dados.map((d) => ({
    zona: d.zona.replace("Zona ", "Z.").replace("Barra/Jacarepaguá", "Barra"),
    Roubos: d.roubosMes,
  }));

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: "var(--accent-seguranca)" }} />

      {/* Header */}
      <div
        className="pl-5 pr-4 pt-4 pb-3 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--panel-divider)" }}
      >
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
            ISP/RJ — Instituto de Segurança Pública
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <Shield className="w-4 h-4" style={{ color: "var(--rio-red)" }} />
            <p className="text-sm font-bold" style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
              Segurança Pública · {dados[0]?.mes} {dados[0]?.ano}
            </p>
          </div>
        </div>
        <span className="text-[9px]" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
          Atualizado mensalmente
        </span>
      </div>

      <div className="flex flex-col lg:flex-row">
        {/* Zonas */}
        <div className="flex-1">
          {dados.map((zona) => (
            <div
              key={zona.zona}
              className="flex items-center gap-3 px-4 pl-5 py-3 transition"
              style={{ borderBottom: "1px solid var(--panel-divider)" }}
            >
              <div
                className="w-1.5 h-7 rounded-full shrink-0"
                style={{ background: nivelAccentCss[zona.nivel] }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate" style={{ color: "var(--text-primary)" }}>
                  {zona.zona}
                </p>
                <p className="text-[9px] truncate" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
                  {zona.roubosMes} roubos · {zona.homicidiosMes} hom. · {zona.furtosVeiculoMes} furtos veíc.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={cn("flex items-center gap-0.5 text-[9px] font-semibold")}
                  style={{
                    color: zona.variacaoMesAnterior < 0
                      ? "var(--rio-teal)"
                      : zona.variacaoMesAnterior > 0
                        ? "var(--rio-red)"
                        : "var(--text-faint)"
                  }}>
                  {zona.variacaoMesAnterior < 0 ? <TrendingDown className="w-3 h-3" /> :
                    zona.variacaoMesAnterior > 0 ? <TrendingUp className="w-3 h-3" /> :
                      <Minus className="w-3 h-3" />}
                  {Math.abs(zona.variacaoMesAnterior)}%
                </span>
                <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded border", nivelRiscoCorBg(zona.nivel))}>
                  {nivelRiscoLabel(zona.nivel)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div
          className="px-4 py-3 pl-5 lg:w-56"
          style={{ borderTop: "1px solid var(--panel-divider)" }}
        >
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] mb-3"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
            Roubos / Zona
          </p>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={chartData} barSize={12} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="zona" tick={{ fontSize: 8, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 8, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontSize: 10, background: "var(--panel-bg)", border: "1px solid var(--panel-border)", borderRadius: 4, padding: "4px 8px" }}
                labelStyle={{ fontWeight: 700, color: "var(--text-primary)" }}
                itemStyle={{ color: "var(--rio-red)" }}
              />
              <Bar dataKey="Roubos" fill="var(--rio-red)" radius={[2, 2, 0, 0]} fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

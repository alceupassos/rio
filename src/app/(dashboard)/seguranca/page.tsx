"use client";

import { useSeguranca } from "@/hooks/useRioData";
import WidgetSeguranca from "@/components/widgets/WidgetSeguranca";
import { cn, nivelRiscoCorBg, nivelRiscoLabel } from "@/lib/utils";
import { Shield, TrendingDown, TrendingUp, AlertTriangle } from "lucide-react";
import type { IndiceSeguranca } from "@/types";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function SegurancaPage() {
  const { dados, municipio, fonte } = useSeguranca();

  const chartData = dados.map((z: IndiceSeguranca) => ({
    zona: z.zona.replace("Zona ", "Z. ").replace("Barra/Jacarepaguá", "Barra"),
    Roubos: z.roubosMes,
    Furtos: z.furtosVeiculoMes,
    Homicídios: z.homicidiosMes * 8,
  }));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading font-bold text-2xl text-slate-800">🛡️ Segurança Pública</h1>
        <p className="text-sm text-slate-500">
          Índices mensais por zona · Fonte: {fonte ?? "ISP — Instituto de Segurança Pública/RJ"}
        </p>
      </div>

      {/* Cards municipio */}
      {municipio && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Roubos a Transeunte", valor: municipio.rouboTraneunte?.toLocaleString("pt-BR") ?? "—", icon: AlertTriangle, cor: "text-orange-600", bg: "bg-orange-50" },
            { label: "Roubos de Veículo", valor: municipio.rouboVeiculo?.toLocaleString("pt-BR") ?? "—", icon: TrendingUp, cor: "text-red-600", bg: "bg-red-50" },
            { label: "Furtos de Veículo", valor: municipio.furtoVeiculo?.toLocaleString("pt-BR") ?? "—", icon: TrendingDown, cor: "text-yellow-600", bg: "bg-yellow-50" },
            { label: "Homicídios Dolosos", valor: municipio.homicidiosDolosos?.toLocaleString("pt-BR") ?? "—", icon: Shield, cor: "text-slate-600", bg: "bg-slate-100" },
          ].map(({ label, valor, icon: Icon, cor, bg }) => (
            <div key={label} className={cn("rounded-2xl p-4", bg)}>
              <Icon className={cn("w-5 h-5 mb-2", cor)} />
              <p className="text-xs text-slate-500 mb-1">{label}</p>
              <p className={cn("text-2xl font-bold", cor)}>{valor}</p>
              <p className="text-[10px] text-slate-400 mt-1">
                {municipio.mes}/{municipio.ano} — Rio de Janeiro
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Gráfico comparativo */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <p className="font-heading font-bold text-slate-800 mb-4">Ocorrências por Zona — Comparativo</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} margin={{ top: 0, right: 10, left: -15, bottom: 0 }}>
            <XAxis dataKey="zona" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid #e2e8f0" }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="Roubos" fill="#EF4444" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Furtos" fill="#F59E0B" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Homicídios" fill="#0A3D3D" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Mapa de risco por zona */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <p className="font-heading font-bold text-slate-800">Nível de Risco por Zona</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-100">
          {dados.map((zona: IndiceSeguranca) => (
            <div key={zona.zona} className="bg-white p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold text-slate-700">{zona.zona}</p>
                <span className={cn("text-xs font-bold px-2 py-1 rounded-full", nivelRiscoCorBg(zona.nivel))}>
                  {nivelRiscoLabel(zona.nivel)}
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Roubos</span>
                  <span className="font-semibold text-slate-700">{zona.roubosMes.toLocaleString("pt-BR")}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Homicídios</span>
                  <span className="font-semibold text-slate-700">{zona.homicidiosMes}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Furtos veículo</span>
                  <span className="font-semibold text-slate-700">{zona.furtosVeiculoMes}</span>
                </div>
                <div className="flex justify-between text-xs pt-1 border-t border-slate-100">
                  <span className="text-slate-500">vs. mês anterior</span>
                  <span className={cn("font-bold", zona.variacaoMesAnterior < 0 ? "text-emerald-600" : "text-red-600")}>
                    {zona.variacaoMesAnterior > 0 ? "+" : ""}{zona.variacaoMesAnterior}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Widget completo */}
      <WidgetSeguranca dados={dados} />

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-800">
        <strong>⚠️ Nota sobre os dados:</strong> As estatísticas são publicadas mensalmente pelo ISP/RJ com defasagem de 30–60 dias.
        Para situações de emergência, ligue 190 (PM) ou 193 (Bombeiros).
      </div>
    </div>
  );
}

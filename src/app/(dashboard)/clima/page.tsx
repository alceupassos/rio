"use client";

import { useClima, useQualidadeAr } from "@/hooks/useRioData";
import WidgetClima from "@/components/widgets/WidgetClima";
import WidgetQualidadeAr from "@/components/widgets/WidgetQualidadeAr";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { Thermometer, Droplets, Wind, Sun } from "lucide-react";

export default function ClimaPage() {
  const { clima, previsao, fonte } = useClima();
  const { qualidade } = useQualidadeAr();

  const chartData = previsao.map((d: { diaSemana: string; tempMax: number; tempMin: number; precipitacaoChance: number }) => ({
    dia: d.diaSemana,
    "Máx.": d.tempMax,
    "Mín.": d.tempMin,
    "Chuva %": d.precipitacaoChance,
  }));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-800">⛅ Clima & Ambiente</h1>
          <p className="text-sm text-slate-500">Condições meteorológicas · Fonte: {fonte ?? "OpenWeatherMap"} · SMAC</p>
        </div>
      </div>

      {/* Métricas principais */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: Thermometer, label: "Temperatura", valor: `${clima.temperatura}°C`, sub: `Sensação ${clima.sensacaoTermica}°C`, cor: "text-orange-500", bg: "bg-orange-50" },
          { icon: Droplets, label: "Humidade", valor: `${clima.humidade}%`, sub: "Relativa do ar", cor: "text-blue-500", bg: "bg-blue-50" },
          { icon: Wind, label: "Vento", valor: `${clima.velocidadeVento} km/h`, sub: clima.direcaoVento, cor: "text-teal-500", bg: "bg-teal-50" },
          { icon: Sun, label: "Índice UV", valor: String(clima.indiceUV), sub: clima.indiceUV >= 8 ? "Muito Alto" : clima.indiceUV >= 6 ? "Alto" : "Moderado", cor: "text-yellow-500", bg: "bg-yellow-50" },
        ].map(({ icon: Icon, label, valor, sub, cor, bg }) => (
          <div key={label} className={`rounded-2xl p-4 ${bg}`}>
            <Icon className={`w-5 h-5 ${cor} mb-2`} />
            <p className="text-xs text-slate-500">{label}</p>
            <p className={`text-2xl font-bold ${cor}`}>{valor}</p>
            <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Widget clima detalhado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <WidgetClima clima={clima} previsao={previsao} />
        <WidgetQualidadeAr dados={qualidade} />
      </div>

      {/* Gráfico previsão 7 dias */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <p className="font-heading font-bold text-slate-800 mb-4">Previsão de Temperatura — 7 Dias</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="dia" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} unit="°" />
            <Tooltip
              contentStyle={{ borderRadius: 8, fontSize: 12, border: "1px solid #e2e8f0" }}
              formatter={(v: unknown, n: unknown) => [`${v}${n === "Chuva %" ? "%" : "°C"}`, String(n)]}
            />
            <Line type="monotone" dataKey="Máx." stroke="#EF4444" strokeWidth={2} dot={{ fill: "#EF4444", r: 4 }} />
            <Line type="monotone" dataKey="Mín." stroke="#0EA5E9" strokeWidth={2} dot={{ fill: "#0EA5E9", r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

"use client";

import { useTransporte } from "@/hooks/useRioData";

import { cn, statusTransporteCor, statusTransporteLabel } from "@/lib/utils";
import { CheckCircle, XCircle, AlertCircle, Clock, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const tipoLabel: Record<string, string> = {
  metro: "🚇 Metrô", brt: "🚌 BRT", vlt: "🚃 VLT",
  supervia: "🚆 SuperVia", barcas: "⛴️ Barcas", teleferico: "🚡 Teleférico",
};

const statusIcon = {
  operando: <CheckCircle className="w-4 h-4 text-emerald-500" />,
  parcial: <AlertCircle className="w-4 h-4 text-yellow-500" />,
  suspenso: <XCircle className="w-4 h-4 text-red-500" />,
  programado: <Clock className="w-4 h-4 text-slate-400" />,
};

export default function TransportePage() {
  const { gps, linhas } = useTransporte();
  const totalOp = linhas.filter((l) => l.status === "operando").length;
  const totalSusp = linhas.filter((l) => l.status === "suspenso").length;
  const totalParc = linhas.filter((l) => l.status === "parcial").length;

  const chartData = gps?.topLinhas ?? [];
  const grupos = ["metro", "brt", "vlt", "supervia", "barcas", "teleferico"];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading font-bold text-2xl text-slate-800">🚌 Transporte Público</h1>
        <p className="text-sm text-slate-500">Status em tempo real de todas as linhas · Fonte: DATA.RIO, MetrôRio, SuperVia</p>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Linhas Operando", valor: totalOp, cor: "text-emerald-600", bg: "bg-emerald-50", icon: CheckCircle },
          { label: "Com Ocorrência", valor: totalParc, cor: "text-yellow-600", bg: "bg-yellow-50", icon: AlertCircle },
          { label: "Suspensas", valor: totalSusp, cor: "text-red-600", bg: "bg-red-50", icon: XCircle },
          { label: "Ônibus em GPS", valor: gps?.totalVeiculos ?? "—", cor: "text-blue-600", bg: "bg-blue-50", icon: TrendingUp },
        ].map(({ label, valor, cor, bg, icon: Icon }) => (
          <div key={label} className={cn("rounded-2xl p-4 flex items-center gap-3", bg)}>
            <Icon className={cn("w-6 h-6 shrink-0", cor)} />
            <div>
              <p className={cn("text-xl font-bold", cor)}>{valor}</p>
              <p className="text-xs text-slate-600">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Ônibus mais ativos */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <p className="font-heading font-bold text-slate-800 mb-4">Top 10 Linhas — Ônibus Ativos (GPS em tempo real)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} margin={{ top: 0, right: 10, left: -15, bottom: 0 }}>
              <XAxis dataKey="linha" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="onibusAtivos" name="Ônibus" radius={[4, 4, 0, 0]}>
                {chartData.map((_: unknown, i: number) => (
                  <Cell key={i} fill={i < 3 ? "#00A878" : "#0A3D3D"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Status por tipo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {grupos.map((tipo) => {
          const grupo = linhas.filter((l) => l.tipo === tipo);
          if (grupo.length === 0) return null;
          return (
            <div key={tipo} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
                <p className="font-bold text-slate-700">{tipoLabel[tipo]}</p>
              </div>
              <div className="divide-y divide-slate-50">
                {grupo.map((linha) => (
                  <div key={linha.id} className="flex items-center gap-3 px-4 py-3">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: linha.cor }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">{linha.nome}</p>
                      {linha.ocorrencia && <p className="text-xs text-yellow-600">{linha.ocorrencia}</p>}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {statusIcon[linha.status]}
                      <span className={cn("text-xs font-semibold", statusTransporteCor(linha.status))}>
                        {statusTransporteLabel(linha.status)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

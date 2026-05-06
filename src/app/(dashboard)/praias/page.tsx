"use client";

import { usePraias } from "@/hooks/useRioData";

import { cn, qualidadeAguaCor, qualidadeAguaLabel } from "@/lib/utils";
import { Waves, Thermometer } from "lucide-react";
import type { StatusPraia } from "@/types";

const bandeiraEmoji = { verde: "🟢", amarela: "🟡", vermelha: "🔴" };
const bandeiraLabel = { verde: "Segura", amarela: "Atenção", vermelha: "Perigosa" };
const bandeiraCorCard = { verde: "border-emerald-200 bg-emerald-50", amarela: "border-yellow-200 bg-yellow-50", vermelha: "border-red-200 bg-red-50" };
const lotacaoLabel = { baixa: "Tranquila", media: "Movimentada", alta: "Lotada" };
const lotacaoBg = { baixa: "bg-emerald-100 text-emerald-700", media: "bg-yellow-100 text-yellow-700", alta: "bg-red-100 text-red-700" };

export default function PraiasPage() {
  const { praias, fonte } = usePraias();

  const proprias = praias.filter((p: StatusPraia) => p.qualidadeAgua === "propria").length;
  const improprias = praias.filter((p: StatusPraia) => p.qualidadeAgua === "impropria").length;
  const regulares = praias.filter((p: StatusPraia) => p.qualidadeAgua === "regular").length;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading font-bold text-2xl text-slate-800">🏖️ Praias Cariocas</h1>
        <p className="text-sm text-slate-500">Balneabilidade e condições do mar · Fonte: {fonte ?? "INEA / DATA.RIO"}</p>
      </div>

      {/* Resumo rápido */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Próprias para banho", valor: proprias, cor: "text-emerald-600", bg: "bg-emerald-50", emoji: "✅" },
          { label: "Impróprias", valor: improprias, cor: "text-red-600", bg: "bg-red-50", emoji: "❌" },
          { label: "Condição Regular", valor: regulares, cor: "text-yellow-600", bg: "bg-yellow-50", emoji: "⚠️" },
        ].map(({ label, valor, cor, bg, emoji }) => (
          <div key={label} className={cn("rounded-2xl p-4 text-center", bg)}>
            <p className="text-2xl mb-1">{emoji}</p>
            <p className={cn("text-3xl font-bold", cor)}>{valor}</p>
            <p className="text-xs text-slate-600 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Grid de praias — cards detalhados */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {praias.map((praia: StatusPraia) => (
          <div key={praia.nome} className={cn("rounded-2xl border-2 p-4 bg-white transition hover:shadow-md", bandeiraCorCard[praia.bandeira])}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-heading font-bold text-slate-800">{praia.nome}</p>
                <p className="text-xs text-slate-500">{praia.zona}</p>
              </div>
              <span className="text-2xl">{bandeiraEmoji[praia.bandeira]}</span>
            </div>

            {/* Bandeira */}
            <div className="mb-3">
              <p className="text-xs text-slate-500 mb-1">Bandeira</p>
              <p className="text-sm font-bold text-slate-700">{bandeiraLabel[praia.bandeira]}</p>
            </div>

            {/* Qualidade */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-slate-500">Água</p>
                <p className={cn("text-sm font-bold", qualidadeAguaCor(praia.qualidadeAgua))}>
                  {qualidadeAguaLabel(praia.qualidadeAgua)}
                </p>
              </div>
              <span className={cn("text-xs font-semibold px-2 py-1 rounded-full", lotacaoBg[praia.lotacao])}>
                👥 {lotacaoLabel[praia.lotacao]}
              </span>
            </div>

            {/* Métricas físicas */}
            <div className="flex gap-3 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-orange-400" />
                <div>
                  <p className="text-[10px] text-slate-400">Temperatura</p>
                  <p className="text-xs font-bold text-slate-700">{praia.temperaturaAgua}°C</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5 text-blue-400" />
                <div>
                  <p className="text-[10px] text-slate-400">Ondas</p>
                  <p className="text-xs font-bold text-slate-700">{praia.alturaOndas}m</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legenda */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="font-semibold text-blue-800 mb-2">📋 Guia de Bandeiras</p>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div><span className="font-bold text-emerald-600">🟢 Verde</span> — Condições seguras para banho. Sem correntes perigosas.</div>
          <div><span className="font-bold text-yellow-600">🟡 Amarela</span> — Atenção. Ondas ou correntes acima do normal.</div>
          <div><span className="font-bold text-red-600">🔴 Vermelha</span> — Proibido banhar. Risco de afogamento.</div>
        </div>
        <p className="text-xs text-blue-600 mt-3">Fonte: INEA (Instituto Estadual do Ambiente) · DATA.RIO · Atualizado diariamente às 6h</p>
      </div>
    </div>
  );
}

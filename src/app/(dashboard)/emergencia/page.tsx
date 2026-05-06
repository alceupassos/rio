"use client";

import { useEmergencia } from "@/hooks/useRioData";
import { Phone, Clock, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServicoEmergencia } from "@/types";

const tipoConfig: Record<string, { bg: string; label: string; emoji: string; descricao: string }> = {
  samu: { bg: "bg-red-600", label: "SAMU", emoji: "🚑", descricao: "Urgências e emergências médicas pré-hospitalares" },
  bombeiro: { bg: "bg-orange-500", label: "Bombeiros", emoji: "🚒", descricao: "Incêndios, resgates, afogamentos e acidentes" },
  policia: { bg: "bg-blue-700", label: "Polícia Militar", emoji: "🚔", descricao: "Ocorrências de segurança pública e emergências" },
  "defesa-civil": { bg: "bg-yellow-500", label: "Defesa Civil", emoji: "⛑️", descricao: "Desastres naturais, deslizamentos e alagamentos" },
  cet: { bg: "bg-teal-600", label: "CET-Rio", emoji: "🚦", descricao: "Acidentes de trânsito e operações viárias" },
  guarda: { bg: "bg-slate-600", label: "Guarda Municipal", emoji: "👮", descricao: "Segurança patrimonial e espaços públicos" },
};

export default function EmergenciaPage() {
  const { servicos } = useEmergencia();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading font-bold text-2xl text-slate-800">🚨 Serviços de Emergência</h1>
        <p className="text-sm text-slate-500">Contatos de emergência 24h · Rio de Janeiro</p>
      </div>

      {/* Alerta vermelho destaque */}
      <div className="bg-red-600 rounded-2xl p-5 text-white">
        <p className="font-heading font-bold text-xl mb-1">⚠️ Em caso de emergência iminente</p>
        <p className="text-red-100 text-sm mb-4">Ligue imediatamente para o serviço mais adequado. Todos operam 24 horas, 7 dias por semana.</p>
        <div className="flex flex-wrap gap-3">
          {[
            { num: "192", label: "SAMU" },
            { num: "193", label: "Bombeiros" },
            { num: "190", label: "Polícia" },
            { num: "199", label: "Defesa Civil" },
          ].map(({ num, label }) => (
            <a key={num} href={`tel:${num}`}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition rounded-xl px-4 py-2.5 font-bold text-lg">
              <Phone className="w-4 h-4" />
              {num} <span className="text-sm font-normal text-red-100">— {label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Cards dos serviços */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {servicos.map((svc: ServicoEmergencia) => {
          const cfg = tipoConfig[svc.tipo];
          return (
            <div key={svc.nome} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className={cn("px-5 py-4 flex items-center gap-4", cfg.bg)}>
                <span className="text-3xl">{cfg.emoji}</span>
                <div className="flex-1">
                  <p className="text-white font-heading font-bold text-lg">{svc.nome}</p>
                  <p className="text-white/70 text-xs">{cfg.descricao}</p>
                </div>
                <a href={`tel:${svc.telefone}`}
                  className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition rounded-xl px-4 py-2 font-bold text-white text-lg">
                  <Phone className="w-4 h-4" /> {svc.telefone}
                </a>
              </div>
              <div className="px-5 py-4 grid grid-cols-2 gap-4">
                {svc.tempoMedioAtendimento && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-400">Tempo médio resp.</p>
                      <p className="text-sm font-bold text-slate-700">~{svc.tempoMedioAtendimento} min</p>
                    </div>
                  </div>
                )}
                {svc.ocorrenciasAtivas !== undefined && (
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-[10px] text-slate-400">Ocorrências ativas</p>
                      <p className="text-sm font-bold text-slate-700">{svc.ocorrenciasAtivas}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Outros contatos úteis */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <p className="font-heading font-bold text-slate-800 mb-4">📞 Outros Contatos Úteis</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { label: "Central 1746 (Prefeitura)", num: "1746" },
            { label: "CEDAE (Água)", num: "0800-282-1195" },
            { label: "Light (Energia)", num: "0800-721-0987" },
            { label: "COR — Centro de Operações", num: "(21) 3396-1746" },
            { label: "Polícia Civil RJ", num: "127" },
            { label: "Procon Rio", num: "151" },
          ].map(({ label, num }) => (
            <a key={label} href={`tel:${num.replace(/\D/g, "")}`}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 hover:border-[#00A878] hover:bg-emerald-50 transition group">
              <Phone className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#00A878] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-700 truncate">{label}</p>
                <p className="text-xs text-slate-500">{num}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

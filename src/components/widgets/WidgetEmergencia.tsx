"use client";

import { Phone, Siren, Flame, HeartPulse, ShieldCheck, Car, Activity, Clock } from "lucide-react";
import type { ServicoEmergencia } from "@/types";

interface Props {
  servicos: ServicoEmergencia[];
}

const tipoIcon: Record<string, React.ElementType> = {
  policia:        ShieldCheck,
  bombeiro:       Flame,
  samu:           HeartPulse,
  "defesa-civil": Siren,
  cet:            Car,
  guarda:         ShieldCheck,
};

const tipoCssCor: Record<string, string> = {
  policia:        "var(--rio-blue)",
  bombeiro:       "var(--rio-orange)",
  samu:           "var(--rio-red)",
  "defesa-civil": "var(--rio-yellow)",
  cet:            "var(--rio-purple)",
  guarda:         "var(--rio-teal)",
};

export default function WidgetEmergencia({ servicos }: Props) {
  const totalOcorrencias = servicos.reduce((a, s) => a + (s.ocorrenciasAtivas ?? 0), 0);

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: "var(--accent-emergencia)" }} />

      {/* Header */}
      <div className="pl-5 pr-4 pt-4 pb-3 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--panel-divider)" }}>
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
            Central de Emergência · Rio de Janeiro
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <Siren className="w-4 h-4" style={{ color: "var(--rio-red)" }} />
            <p className="text-sm font-bold" style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
              Serviços de Emergência
            </p>
          </div>
        </div>
        {totalOcorrencias > 0 && (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded animate-pulse"
            style={{
              background: "var(--rio-red-bg)",
              border: "1px solid var(--rio-red-border)",
              color: "var(--rio-red)",
            }}>
            <Activity className="w-3 h-3" />
            {totalOcorrencias} ativos
          </span>
        )}
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-2 gap-2 p-4 pl-5">
        {servicos.map((servico) => {
          const Icon = tipoIcon[servico.tipo] ?? Activity;
          return (
            <div key={servico.nome}
              className="flex flex-col gap-2.5 rounded-md p-3 transition"
              style={{ background: "var(--panel-header-bg)", border: "1px solid var(--panel-border)" }}>
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 shrink-0" style={{ color: tipoCssCor[servico.tipo] }} />
                <p className="text-xs font-bold leading-tight" style={{ color: "var(--text-primary)" }}>{servico.nome}</p>
              </div>
              <a
                href={`tel:${servico.telefone}`}
                className="flex items-center gap-1.5 text-xs transition"
                style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono-data)" }}
              >
                <Phone className="w-3 h-3" />
                <span>{servico.telefone}</span>
              </a>
              {servico.ocorrenciasAtivas != null && (
                <div className="flex items-center justify-between mt-auto">
                  {servico.ocorrenciasAtivas > 0 ? (
                    <span className="flex items-center gap-1 text-[9px] font-semibold"
                      style={{ color: "var(--rio-red)" }}>
                      <Activity className="w-2.5 h-2.5" />
                      {servico.ocorrenciasAtivas} ocorrência{servico.ocorrenciasAtivas !== 1 && "s"}
                    </span>
                  ) : (
                    <span className="text-[9px] font-semibold" style={{ color: "var(--rio-teal)" }}>Sem ocorrências</span>
                  )}
                  {servico.tempoMedioAtendimento != null && (
                    <span className="flex items-center gap-1 text-[9px]"
                      style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
                      <Clock className="w-2.5 h-2.5" />
                      {servico.tempoMedioAtendimento}min
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

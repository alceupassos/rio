"use client";

import { Waves, Thermometer, Users, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { cn, qualidadeAguaCor, qualidadeAguaLabel } from "@/lib/utils";
import type { StatusPraia, StatusBandeira } from "@/types";

interface Props {
  praias: StatusPraia[];
}

const bandeiraIcon: Record<StatusBandeira, React.ElementType> = {
  verde: CheckCircle,
  amarela: AlertCircle,
  vermelha: XCircle,
};

const bandeiraColor: Record<StatusBandeira, string> = {
  verde:    "var(--rio-teal)",
  amarela:  "var(--rio-yellow)",
  vermelha: "var(--rio-red)",
};

const lotacaoLabel = { baixa: "Calma", media: "Movimentada", alta: "Lotada" };
const lotacaoCssColor: Record<string, string> = {
  baixa: "var(--rio-teal)",
  media: "var(--rio-yellow)",
  alta:  "var(--rio-red)",
};

export default function WidgetPraias({ praias }: Props) {
  const proprias   = praias.filter((p) => p.qualidadeAgua === "propria").length;
  const improprias = praias.filter((p) => p.qualidadeAgua === "impropria").length;

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: "var(--accent-praias)" }} />

      {/* Header */}
      <div className="pl-5 pr-4 pt-4 pb-3" style={{ borderBottom: "1px solid var(--panel-divider)" }}>
        <p className="text-[9px] font-medium uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
          INEA · Monitoramento de Praias
        </p>
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-2">
            <Waves className="w-4 h-4" style={{ color: "var(--accent-praias)" }} />
            <p className="text-sm font-bold" style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
              Condições das Praias
            </p>
          </div>
          <div className="flex gap-2 text-[9px]">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded font-semibold"
              style={{ background: "var(--rio-teal-bg)", border: "1px solid var(--rio-teal-border)", color: "var(--rio-teal)" }}>
              <CheckCircle className="w-2.5 h-2.5" /> {proprias} próprias
            </span>
            {improprias > 0 && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded font-semibold"
                style={{ background: "var(--rio-red-bg)", border: "1px solid var(--rio-red-border)", color: "var(--rio-red)" }}>
                <XCircle className="w-2.5 h-2.5" /> {improprias} impróprias
              </span>
            )}
          </div>
        </div>
      </div>

      {/* List */}
      <div>
        {praias.map((praia) => {
          const BIcon = bandeiraIcon[praia.bandeira];
          return (
            <div
              key={praia.nome}
              className="flex items-center gap-3 px-4 pl-5 py-2.5 transition"
              style={{ borderBottom: "1px solid var(--panel-divider)" }}
            >
              <BIcon className="w-4 h-4 shrink-0" style={{ color: bandeiraColor[praia.bandeira] }} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{praia.nome}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={cn("text-[9px] font-medium", qualidadeAguaCor(praia.qualidadeAgua))}>
                    {qualidadeAguaLabel(praia.qualidadeAgua)}
                  </span>
                  <span style={{ color: "var(--text-faint)" }}>·</span>
                  <span className="text-[9px] font-medium flex items-center gap-0.5"
                    style={{ color: lotacaoCssColor[praia.lotacao] }}>
                    <Users className="w-2.5 h-2.5" />
                    {lotacaoLabel[praia.lotacao]}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0 space-y-0.5">
                <div className="flex items-center gap-1 justify-end text-[9px]" style={{ color: "var(--text-muted)" }}>
                  <Thermometer className="w-2.5 h-2.5" style={{ color: "var(--rio-orange)" }} />
                  <span className="font-medium" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-secondary)" }}>
                    {praia.temperaturaAgua}°C
                  </span>
                </div>
                <div className="flex items-center gap-1 justify-end text-[9px]" style={{ color: "var(--text-muted)" }}>
                  <Waves className="w-2.5 h-2.5" style={{ color: "var(--accent-praias)" }} />
                  <span style={{ fontFamily: "var(--font-mono-data)" }}>{praia.alturaOndas}m</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="px-5 py-2.5 flex items-center gap-4" style={{ borderTop: "1px solid var(--panel-divider)" }}>
        {[
          { Icon: CheckCircle, cssColor: "var(--rio-teal)",   label: "Verde — Segura" },
          { Icon: AlertCircle, cssColor: "var(--rio-yellow)", label: "Amarela — Atenção" },
          { Icon: XCircle,     cssColor: "var(--rio-red)",    label: "Vermelha — Perigosa" },
        ].map(({ Icon, cssColor, label }) => (
          <div key={label} className="flex items-center gap-1">
            <Icon className="w-3 h-3" style={{ color: cssColor }} />
            <span className="text-[9px]" style={{ color: "var(--text-faint)" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

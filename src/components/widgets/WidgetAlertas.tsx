"use client";

import { AlertTriangle, CloudRain, Waves, Wind, Thermometer, Mountain, CheckCircle, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AlertaRio, EstagioAlerta } from "@/types";

interface Props {
  alertas: AlertaRio[];
  estagioGlobal: EstagioAlerta;
}

const tipoIcon = {
  chuva: CloudRain,
  alagamento: Waves,
  deslizamento: Mountain,
  ventania: Wind,
  calor: Thermometer,
};

const estagioLabel: Record<EstagioAlerta, string> = {
  normal:  "NORMAL",
  atencao: "ATENÇÃO",
  alerta:  "ALERTA",
  crise:   "CRISE",
};

// CSS variable-based colors — work in both light and dark modes
const estagioAccentCss: Record<EstagioAlerta, string> = {
  normal:  "var(--rio-teal)",
  atencao: "var(--rio-yellow)",
  alerta:  "var(--rio-orange)",
  crise:   "var(--rio-red)",
};

const estagioBgCss: Record<EstagioAlerta, string> = {
  normal:  "var(--rio-teal-bg)",
  atencao: "var(--rio-yellow-bg)",
  alerta:  "var(--rio-orange-bg)",
  crise:   "var(--rio-red-bg)",
};

const estagioBorderCss: Record<EstagioAlerta, string> = {
  normal:  "var(--rio-teal-border)",
  atencao: "var(--rio-yellow-border)",
  alerta:  "var(--rio-orange-border)",
  crise:   "var(--rio-red-border)",
};

export default function WidgetAlertas({ alertas, estagioGlobal }: Props) {
  const accentColor = estagioAccentCss[estagioGlobal];
  const accentBg    = estagioBgCss[estagioGlobal];
  const accentBorder = estagioBorderCss[estagioGlobal];

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: accentColor }} />

      {/* Header */}
      <div className="card-header-orange pl-5 pr-4 pt-4 pb-3">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.18em]"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
        >
          COR · Centro de Operações
        </p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" style={{ color: accentColor }} />
            <p
              className="text-base font-bold"
              style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}
            >
              AlertaRio
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex items-center justify-center w-2.5 h-2.5">
              {estagioGlobal !== "normal" && (
                <span
                  className="absolute inline-flex w-full h-full rounded-full opacity-60 animate-ping"
                  style={{ background: accentColor }}
                />
              )}
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: accentColor }}
              />
            </span>
            <span
              className="text-sm font-bold tracking-widest stat-gradient-orange"
              style={{ fontFamily: "var(--font-mono-data)" }}
            >
              {estagioLabel[estagioGlobal]}
            </span>
          </div>
        </div>
      </div>

      {/* Alerts list */}
      <div
        className="max-h-64 overflow-y-auto no-scrollbar"
        style={{ borderBottom: "1px solid var(--panel-divider)" }}
      >
        {alertas.length === 0 ? (
          <div className="py-8 flex flex-col items-center gap-2">
            <CheckCircle className="w-6 h-6" style={{ color: "var(--rio-teal)" }} />
            <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
              Nenhum alerta ativo
            </p>
            <p className="text-[10px]" style={{ color: "var(--text-faint)" }}>
              Condições estáveis na cidade
            </p>
          </div>
        ) : (
          alertas.map((alerta) => {
            const Icon = tipoIcon[alerta.tipo] ?? AlertTriangle;
            const alertaAccent = estagioAccentCss[alerta.estagio];
            const alertaBg     = estagioBgCss[alerta.estagio];
            const alertaBorder = estagioBorderCss[alerta.estagio];
            return (
              <div
                key={alerta.id}
                className="px-4 pl-5 py-3 transition"
                style={{ borderBottom: "1px solid var(--panel-divider)" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--panel-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-7 h-7 rounded flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: alertaBg,
                      border: `1px solid ${alertaBorder}`,
                      color: alertaAccent,
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase tracking-wider"
                        style={{
                          color: alertaAccent,
                          background: alertaBg,
                          borderColor: alertaBorder,
                        }}
                      >
                        {estagioLabel[alerta.estagio]}
                      </span>
                      <span
                        className="text-[9px] capitalize"
                        style={{ color: "var(--text-faint)" }}
                      >
                        {alerta.tipo}
                      </span>
                    </div>
                    <p className="text-xs leading-snug" style={{ color: "var(--text-secondary)" }}>
                      {alerta.descricao}
                    </p>
                    {alerta.bairrosAfetados.length > 0 && (
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-2.5 h-2.5" style={{ color: "var(--text-faint)" }} />
                        <p className="text-[9px]" style={{ color: "var(--text-faint)" }}>
                          {alerta.bairrosAfetados.slice(0, 3).join(", ")}
                          {alerta.bairrosAfetados.length > 3 && ` +${alerta.bairrosAfetados.length - 3}`}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-2">
        <p
          className="text-[9px]"
          style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}
        >
          Fonte: COR.Rio · Atualizado há menos de 2 min
        </p>
      </div>
    </div>
  );
}

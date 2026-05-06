"use client";

import { cn, statusTransporteCor, statusTransporteLabel } from "@/lib/utils";
import type { LinhaTransporte } from "@/types";
import { Train, Bus, Anchor, CheckCircle, AlertCircle, XCircle, Clock, CableCar } from "lucide-react";

interface Props {
  linhas: LinhaTransporte[];
}

const tipoLabel: Record<string, string> = {
  metro: "Metrô",
  brt: "BRT",
  vlt: "VLT",
  supervia: "SuperVia",
  barcas: "Barcas",
  teleferico: "Teleférico",
};

const tipoIcon: Record<string, React.ElementType> = {
  metro: Train,
  brt: Bus,
  vlt: Train,
  supervia: Train,
  barcas: Anchor,
  teleferico: CableCar,
};

const statusIconEl: Record<string, React.ElementType> = {
  operando: CheckCircle,
  parcial: AlertCircle,
  suspenso: XCircle,
  programado: Clock,
};

const statusIconCssColor: Record<string, string> = {
  operando: "var(--rio-teal)",
  parcial: "var(--rio-yellow)",
  suspenso: "var(--rio-red)",
  programado: "var(--text-faint)",
};

const grupos = ["metro", "brt", "vlt", "supervia", "barcas", "teleferico"];

export default function WidgetTransporte({ linhas }: Props) {
  const por_tipo = grupos.reduce<Record<string, LinhaTransporte[]>>((acc, tipo) => {
    acc[tipo] = linhas.filter((l) => l.tipo === tipo);
    return acc;
  }, {});

  const totalOperando = linhas.filter((l) => l.status === "operando").length;
  const totalSuspenso = linhas.filter((l) => l.status === "suspenso").length;

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: "var(--accent-transporte)" }} />

      {/* Header */}
      <div
        className="pl-5 pr-4 pt-4 pb-3 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--panel-divider)" }}
      >
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
            MetrôRio · SuperVia · DATA.RIO
          </p>
          <p className="text-sm font-bold mt-0.5"
            style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
            Transporte Público
          </p>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded"
            style={{
              background: "var(--rio-teal-bg)",
              border: "1px solid var(--rio-teal-border)",
              color: "var(--rio-teal)",
            }}>
            <CheckCircle className="w-3 h-3" /> {totalOperando} operando
          </span>
          {totalSuspenso > 0 && (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded"
              style={{
                background: "var(--rio-red-bg)",
                border: "1px solid var(--rio-red-border)",
                color: "var(--rio-red)",
              }}>
              <XCircle className="w-3 h-3" /> {totalSuspenso} suspenso
            </span>
          )}
        </div>
      </div>

      {/* Grupos */}
      <div>
        {grupos.map((tipo) => {
          const grupo = por_tipo[tipo];
          if (!grupo || grupo.length === 0) return null;
          const TipoIcon = tipoIcon[tipo] ?? Train;
          return (
            <div
              key={tipo}
              className="px-4 pl-5 py-3"
              style={{ borderBottom: "1px solid var(--panel-divider)" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <TipoIcon className="w-3.5 h-3.5" style={{ color: "var(--rio-teal)" }} />
                <p className="text-[10px] font-bold uppercase tracking-wider"
                  style={{ color: "var(--text-secondary)" }}>{tipoLabel[tipo]}</p>
              </div>
              <div className="space-y-1.5">
                {grupo.map((linha) => {
                  const SIcon = statusIconEl[linha.status] ?? CheckCircle;
                  return (
                    <div key={linha.id} className="flex items-center gap-2">
                      <div
                        className="w-1.5 h-5 rounded-full shrink-0"
                        style={{ backgroundColor: linha.cor }}
                      />
                      <p className="flex-1 text-xs truncate" style={{ color: "var(--text-secondary)" }}>
                        {linha.nome}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <SIcon className="w-3 h-3" style={{ color: statusIconCssColor[linha.status] }} />
                        <span className={cn("text-[9px] font-semibold", statusTransporteCor(linha.status))}
                          style={{ fontFamily: "var(--font-mono-data)" }}>
                          {statusTransporteLabel(linha.status)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="px-5 py-2" style={{ borderTop: "1px solid var(--panel-divider)" }}>
        <p className="text-[9px]" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
          Atualizado há 5 min
        </p>
      </div>
    </div>
  );
}

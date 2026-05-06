"use client";

import { X, MapPin, ExternalLink, Cctv, Circle, WifiOff, Lock } from "lucide-react";
import type { CameraAoVivo } from "@/types";
import { useEffect, useRef } from "react";

interface Props {
  camera: CameraAoVivo | null;
  onClose: () => void;
}

const statusLabel: Record<string, string> = {
  online:     "AO VIVO",
  referencia: "REFERÊNCIA",
  privada:    "ACESSO RESTRITO",
};

const statusIcon: Record<string, React.ElementType> = {
  online:     Circle,
  referencia: ExternalLink,
  privada:    Lock,
};

const statusCssColor: Record<string, string> = {
  online:     "var(--rio-teal)",
  referencia: "var(--rio-yellow)",
  privada:    "var(--text-faint)",
};

const categoriaLabel: Record<string, string> = {
  orla:     "Orla",
  transito: "Trânsito",
  evento:   "Eventos",
  turismo:  "Turismo",
};

export default function CameraModal({ camera, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!camera) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [camera, onClose]);

  if (!camera) return null;

  const SIcon = statusIcon[camera.status];
  const isEmbed = camera.status === "online";
  const isRef   = camera.status === "referencia";

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.80)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div
        className="relative w-full max-w-3xl rounded-xl overflow-hidden shadow-2xl"
        style={{ background: "var(--panel-bg)", border: "1px solid var(--panel-border)" }}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{
            borderBottom: "1px solid var(--panel-divider)",
            background: "var(--panel-header-bg)",
          }}
        >
          <div className="flex items-center gap-3">
            <Cctv className="w-4 h-4" style={{ color: "var(--rio-teal)" }} />
            <div>
              <p className="text-sm font-bold leading-tight"
                style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
                {camera.nome}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <MapPin className="w-2.5 h-2.5" style={{ color: "var(--text-muted)" }} />
                <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                  {camera.bairro} — {camera.zona}
                </p>
                <span style={{ color: "var(--text-faint)" }}>·</span>
                <p className="text-[10px]" style={{ color: "var(--text-faint)" }}>{categoriaLabel[camera.categoria]}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider"
              style={{ color: statusCssColor[camera.status] }}>
              <SIcon className={`w-2.5 h-2.5 ${camera.status === "online" ? "animate-pulse" : ""}`} />
              {statusLabel[camera.status]}
            </div>
            <a
              href={camera.url}
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir no portal de origem"
              className="p-1.5 rounded transition"
              style={{ color: "var(--text-muted)" }}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded transition"
              style={{ color: "var(--text-muted)" }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Camera area */}
        <div className="relative w-full" style={{ aspectRatio: "16/9", background: "#050A10" }}>
          {isEmbed ? (
            <>
              <iframe
                src={camera.url}
                title={camera.nome}
                allow="autoplay; fullscreen"
                className="w-full h-full border-0"
                loading="lazy"
              />
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[9px] font-bold px-2 py-1 rounded"
                  style={{ background: "rgba(0,0,0,0.70)", backdropFilter: "blur(4px)", color: "var(--rio-teal)" }}>
                  <Circle className="w-2 h-2 animate-pulse" />
                  AO VIVO
                </div>
                <span className="text-[9px] px-2 py-1 rounded"
                  style={{ background: "rgba(0,0,0,0.70)", backdropFilter: "blur(4px)", color: "rgba(255,255,255,0.40)", fontFamily: "var(--font-mono-data)" }}>
                  {camera.origem}
                </span>
              </div>
            </>
          ) : isRef ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-6">
              <ExternalLink className="w-10 h-10 opacity-60" style={{ color: "var(--rio-yellow)" }} />
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--text-secondary)" }}>Transmissão em portal externo</p>
                <p className="text-xs mt-1 max-w-xs" style={{ color: "var(--text-muted)" }}>
                  Esta câmera é transmitida diretamente pelo portal{" "}
                  <strong style={{ color: "var(--text-secondary)" }}>{camera.origem}</strong>
                  {" "}e não pode ser embutida por restrições de segurança.
                </p>
              </div>
              <a
                href={camera.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded transition"
                style={{
                  background: "var(--rio-yellow-bg)",
                  border: "1px solid var(--rio-yellow-border)",
                  color: "var(--rio-yellow)",
                }}
              >
                <ExternalLink className="w-4 h-4" />
                Abrir no portal de origem
              </a>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "var(--panel-border)" }}>
                <Lock className="w-7 h-7" style={{ color: "var(--text-faint)" }} />
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--text-muted)" }}>Acesso Restrito</p>
                <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>
                  Câmera de uso institucional — disponível apenas para órgãos autorizados.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-4 py-2.5 flex items-center gap-3"
          style={{ borderTop: "1px solid var(--panel-divider)", background: "var(--panel-header-bg)" }}
        >
          <WifiOff className="w-3 h-3" style={{ color: "var(--text-faint)" }} />
          <p className="text-[9px] flex-1" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
            Origem: {camera.origem} · Disponibilidade: {camera.disponibilidade} · ID {camera.id}
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--rio-teal)" }} />
            <p className="text-[9px]" style={{ color: "var(--text-faint)" }}>
              {camera.lat.toFixed(4)}, {camera.lng.toFixed(4)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

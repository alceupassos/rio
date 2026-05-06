"use client";

import { Newspaper, ExternalLink, Tag } from "lucide-react";
import type { Noticia } from "@/types";
import { tempoRelativo } from "@/lib/utils";

interface Props {
  noticias: Noticia[];
}

// Accent colors as CSS variables — work in both light and dark
const catCss: Record<string, { color: string; bg: string; border: string }> = {
  seguranca: { color: "var(--rio-red)",    bg: "var(--rio-red-bg)",    border: "var(--rio-red-border)" },
  transito:  { color: "var(--rio-orange)", bg: "var(--rio-orange-bg)", border: "var(--rio-orange-border)" },
  saude:     { color: "var(--rio-green2)", bg: "var(--rio-green2-bg)", border: "var(--rio-green2-border)" },
  clima:     { color: "var(--rio-blue)",   bg: "var(--rio-blue-bg)",   border: "var(--rio-blue-border)" },
  cultura:   { color: "var(--rio-purple)", bg: "var(--rio-purple-bg)", border: "var(--rio-purple-border)" },
  politica:  { color: "var(--rio-yellow)", bg: "var(--rio-yellow-bg)", border: "var(--rio-yellow-border)" },
  geral:     { color: "var(--text-muted)", bg: "var(--panel-header-bg)", border: "var(--panel-border)" },
};

const catLabel: Record<string, string> = {
  seguranca: "Segurança",
  transito:  "Trânsito",
  saude:     "Saúde",
  clima:     "Clima",
  cultura:   "Cultura",
  politica:  "Política",
  geral:     "Geral",
};

export default function WidgetNoticias({ noticias }: Props) {
  const primaria = noticias[0];
  const demais   = noticias.slice(1);

  return (
    <div className="cmd-panel relative">
      <div className="cmd-panel-accent" style={{ background: "var(--accent-noticias)" }} />

      {/* Header */}
      <div className="pl-5 pr-4 pt-4 pb-3 flex items-center justify-between"
        style={{ borderBottom: "1px solid var(--panel-divider)" }}>
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em]"
            style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
            Feed de Notícias · Rio de Janeiro
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <Newspaper className="w-4 h-4" style={{ color: "var(--accent-noticias)" }} />
            <p className="text-sm font-bold" style={{ fontFamily: "var(--font-heading-display)", color: "var(--text-primary)" }}>
              Últimas Notícias
            </p>
          </div>
        </div>
        <span className="text-[9px] font-medium" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
          {noticias.length} fontes
        </span>
      </div>

      {/* Notícia em destaque */}
      {primaria && (
        <a
          href={primaria.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block px-4 pl-5 py-4 transition group"
          style={{ borderBottom: "1px solid var(--panel-divider)" }}
        >
          <div className="flex items-start gap-3">
            <div
              className="w-0.5 rounded-full shrink-0 self-stretch mt-0.5"
              style={{ background: catCss[primaria.categoria]?.color ?? "var(--text-faint)" }}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border"
                  style={{
                    color: catCss[primaria.categoria]?.color,
                    background: catCss[primaria.categoria]?.bg,
                    borderColor: catCss[primaria.categoria]?.border,
                  }}
                >
                  <Tag className="w-2 h-2" />{catLabel[primaria.categoria]}
                </span>
                <span className="text-[9px]" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
                  {tempoRelativo(primaria.publicadaEm)} · {primaria.fonte}
                </span>
              </div>
              <p className="text-sm font-bold leading-snug line-clamp-2 transition"
                style={{ color: "var(--text-primary)" }}>
                {primaria.titulo}
              </p>
              {primaria.resumo && (
                <p className="text-xs mt-1.5 leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>
                  {primaria.resumo}
                </p>
              )}
              <div className="flex items-center gap-1 mt-2 text-[10px] transition"
                style={{ color: "var(--text-faint)" }}>
                <ExternalLink className="w-3 h-3" />
                <span>Ler completo</span>
              </div>
            </div>
          </div>
        </a>
      )}

      {/* Lista */}
      <div>
        {demais.map((n) => (
          <a
            key={n.id}
            href={n.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 px-4 pl-5 py-2.5 transition group"
            style={{ borderBottom: "1px solid var(--panel-divider)" }}
          >
            <div
              className="w-1 h-1 rounded-full shrink-0 mt-1.5"
              style={{ background: catCss[n.categoria]?.color ?? "var(--text-faint)" }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs leading-snug line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                {n.titulo}
              </p>
              <p className="text-[9px] mt-0.5" style={{ fontFamily: "var(--font-mono-data)", color: "var(--text-faint)" }}>
                {catLabel[n.categoria]} · {n.fonte} · {tempoRelativo(n.publicadaEm)}
              </p>
            </div>
            <ExternalLink className="w-3 h-3 shrink-0 mt-0.5" style={{ color: "var(--text-faint)" }} />
          </a>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useNoticias } from "@/hooks/useRioData";
import { cn, tempoRelativo } from "@/lib/utils";
import { ExternalLink, RefreshCw } from "lucide-react";
import { useState } from "react";
import type { CategoriaNoticia } from "@/types";

const categorias: { key: CategoriaNoticia | "todas"; label: string; emoji: string }[] = [
  { key: "todas", label: "Todas", emoji: "📰" },
  { key: "seguranca", label: "Segurança", emoji: "🛡️" },
  { key: "transito", label: "Trânsito", emoji: "🚗" },
  { key: "clima", label: "Clima", emoji: "⛅" },
  { key: "saude", label: "Saúde", emoji: "🏥" },
  { key: "cultura", label: "Cultura", emoji: "🎭" },
  { key: "politica", label: "Política", emoji: "🏛️" },
  { key: "geral", label: "Geral", emoji: "📌" },
];

const categoriaCor: Record<string, string> = {
  seguranca: "bg-red-50 text-red-700 border-red-200",
  transito: "bg-orange-50 text-orange-700 border-orange-200",
  saude: "bg-blue-50 text-blue-700 border-blue-200",
  clima: "bg-sky-50 text-sky-700 border-sky-200",
  cultura: "bg-purple-50 text-purple-700 border-purple-200",
  politica: "bg-slate-100 text-slate-700 border-slate-200",
  geral: "bg-gray-50 text-gray-700 border-gray-200",
};

export default function NoticiasPage() {
  const { noticias, fonte } = useNoticias();
  const [filtro, setFiltro] = useState<CategoriaNoticia | "todas">("todas");

  const filtradas = filtro === "todas"
    ? noticias
    : noticias.filter((n: { categoria: string }) => n.categoria === filtro);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-800">📰 Notícias & Eventos</h1>
          <p className="text-sm text-slate-500">
            Fontes: {fonte ?? "G1 Rio, Folha, Rio Times"} · Atualizado a cada 30 min
          </p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-600 hover:bg-slate-50 transition">
          <RefreshCw className="w-3.5 h-3.5" /> Atualizar
        </button>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 flex-wrap">
        {categorias.map(({ key, label, emoji }) => (
          <button
            key={key}
            onClick={() => setFiltro(key)}
            className={cn(
              "flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition border",
              filtro === key
                ? "bg-[#0A3D3D] text-white border-transparent"
                : "bg-white text-slate-600 border-slate-200 hover:border-[#0A3D3D] hover:text-[#0A3D3D]"
            )}
          >
            {emoji} {label}
          </button>
        ))}
      </div>

      {/* Grid de notícias */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtradas.map((noticia: {
          id: string; titulo: string; resumo: string; fonte: string;
          categoria: string; link: string; publicadaEm: string;
        }) => (
          <a
            key={noticia.id}
            href={noticia.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition hover:border-[#00A878]/40 flex flex-col"
          >
            {/* Topo colorido */}
            <div className={cn("px-4 py-2 flex items-center justify-between border-b", categoriaCor[noticia.categoria] ?? categoriaCor.geral)}>
              <span className="text-[10px] font-bold uppercase tracking-wide">{noticia.categoria}</span>
              <span className="text-[10px]">{noticia.fonte}</span>
            </div>
            <div className="px-4 py-4 flex-1 flex flex-col">
              <p className="text-sm font-semibold text-slate-800 leading-snug group-hover:text-[#0A3D3D] transition line-clamp-3 mb-2">
                {noticia.titulo}
              </p>
              {noticia.resumo && (
                <p className="text-xs text-slate-400 line-clamp-2 flex-1">{noticia.resumo}</p>
              )}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <span className="text-[10px] text-slate-400">{tempoRelativo(noticia.publicadaEm)}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#00A878] transition" />
              </div>
            </div>
          </a>
        ))}
      </div>

      {filtradas.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <p className="text-3xl mb-2">📭</p>
          <p>Nenhuma notícia nessa categoria no momento</p>
        </div>
      )}
    </div>
  );
}

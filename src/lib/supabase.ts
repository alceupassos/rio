import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
  ?? process.env.SUPABASE_ANON_PUBLIC
  ?? "placeholder-key";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
  global: {
    fetch: (url, opts) =>
      fetch(url, opts).catch((e) => {
        console.warn("[Supabase] offline — usando dados mock:", e.message);
        return new Response(JSON.stringify([]), { status: 200, headers: { "content-type": "application/json" } });
      }),
  },
});

// ─── Tipos do banco ───────────────────────────────────────────────────────────

export type AlertaCached = {
  id: string;
  estagio: string;
  descricao: string;
  bairros_afetados: string[];
  tipo: string;
  inicio: string;
  fim: string | null;
  fonte: string;
  criado_em: string;
};

export type NoticiasCached = {
  id: string;
  titulo: string;
  resumo: string;
  fonte: string;
  categoria: string;
  url: string;
  publicada_em: string;
  criado_em: string;
};

export type ClimaHistorico = {
  id: string;
  temperatura: number;
  humidade: number;
  precipitacao: number;
  vento_kmh: number;
  indice_uv: number;
  condicao: string;
  registrado_em: string;
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

export async function getAlertasCache() {
  const { data, error } = await supabase
    .from("alertas_rio")
    .select("*")
    .order("criado_em", { ascending: false })
    .limit(10);
  if (error) console.error("[supabase] alertas:", error.message);
  return data ?? [];
}

export async function getNoticiasCache(categoria?: string) {
  let query = supabase
    .from("noticias_cache")
    .select("*")
    .order("publicada_em", { ascending: false })
    .limit(20);
  if (categoria && categoria !== "todas") query = query.eq("categoria", categoria);
  const { data, error } = await query;
  if (error) console.error("[supabase] noticias:", error.message);
  return data ?? [];
}

export async function salvarAlerta(alerta: Omit<AlertaCached, "id" | "criado_em">) {
  const { error } = await supabase.from("alertas_rio").upsert(alerta, { onConflict: "id" });
  if (error) console.error("[supabase] salvarAlerta:", error.message);
}

export async function salvarClima(dados: Omit<ClimaHistorico, "id">) {
  const { error } = await supabase.from("clima_historico").insert(dados);
  if (error) console.error("[supabase] salvarClima:", error.message);
}

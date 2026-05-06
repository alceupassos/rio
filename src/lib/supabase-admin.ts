import "server-only";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey =
  process.env.SUPABASE_PROJECT_KEY ??
  process.env.SUPABASE_PROJET_KEY ??
  process.env.SUPABASE_SERVICE_ROLE;

export const supabaseAdmin =
  supabaseUrl && serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

export function getSupabaseAdmin() {
  if (!supabaseAdmin) {
    throw new Error("Supabase admin não configurado");
  }

  return supabaseAdmin;
}

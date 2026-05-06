#!/usr/bin/env node
/**
 * Rio ao Vivo — Setup do Schema Supabase
 * Executa o supabase-schema.sql no banco via API de management
 * 
 * Uso: node scripts/setup-supabase.js
 */

const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE =
  process.env.SUPABASE_PROJECT_KEY ||
  process.env.SUPABASE_PROJET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE;
const PROJECT_ID =
  process.env.SUPABASE_ID ||
  process.env.SUPASE_ID ||
  process.env.ProjectID;
const ACCESS_TOKEN = process.env.SUPABASE_ACCESS_TOKEN;

if (!SUPABASE_URL || !SERVICE_ROLE) {
  console.error("❌ NEXT_PUBLIC_SUPABASE_URL e uma service role key são obrigatórios no .env.local");
  process.exit(1);
}

const schemaPath = path.resolve(
  __dirname,
  "../supabase/migrations/20260506000000_rio_ao_vivo.sql"
);
const schemaSQL = fs.readFileSync(schemaPath, "utf8");

function hasValidManagementToken(token) {
  return Boolean(token && token.startsWith("sbp_"));
}

async function applySchemaWithAccessToken() {
  if (!ACCESS_TOKEN || !PROJECT_ID) {
    return { applied: false, skipped: true };
  }

  if (!hasValidManagementToken(ACCESS_TOKEN)) {
    throw new Error(
      "SUPABASE_ACCESS_TOKEN inválido. A Management API exige um Personal Access Token da conta Supabase (formato `sbp_...`), não a service role, anon key ou publishable key. Gere em https://supabase.com/dashboard/account/tokens"
    );
  }

  const res = await fetch(
    `https://api.supabase.com/v1/projects/${PROJECT_ID}/database/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: schemaSQL }),
    }
  );

  const body = await res.text();

  if (!res.ok) {
    throw new Error(`Management API ${res.status}: ${body.slice(0, 300)}`);
  }

  const reloadRes = await fetch(
    `https://api.supabase.com/v1/projects/${PROJECT_ID}/database/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: "NOTIFY pgrst, 'reload schema';" }),
    }
  );

  if (!reloadRes.ok) {
    throw new Error(`Schema reload ${reloadRes.status}: ${(await reloadRes.text()).slice(0, 300)}`);
  }

  return { applied: true, skipped: false };
}

async function checkTables() {
  const { createClient } = require("@supabase/supabase-js");
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const tables = ["alertas_rio", "clima_historico", "noticias_cache", "qualidade_praias", "indices_seguranca", "ocorrencias_transito", "event"];
  const results = [];

  for (const table of tables) {
    const { error } = await supabase.from(table).select("*").limit(1);
    results.push({
      table,
      existe: !error,
      status: error?.code ?? 200,
    });
  }

  return results;
}

async function seedDados() {
  const { createClient } = require("@supabase/supabase-js");
  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Seed de alertas iniciais
  const alertas = [
    {
      id: "alerta-1",
      estagio: "atencao",
      descricao: "Possibilidade de chuva forte na Zona Norte e Tijuca",
      bairros_afetados: ["Tijuca", "Méier", "Madureira"],
      tipo: "chuva",
      inicio: new Date().toISOString(),
      fonte: "COR.Rio",
    },
    {
      id: "alerta-2",
      estagio: "normal",
      descricao: "Condições climáticas estáveis nas demais regiões",
      bairros_afetados: [],
      tipo: "chuva",
      inicio: new Date().toISOString(),
      fonte: "COR.Rio",
    },
  ];

  const { error } = await supabase.from("alertas_rio").upsert(alertas, { onConflict: "id" });
  if (error) {
    console.log("⚠️  alertas_rio:", error.message, "(tabela pode não existir ainda)");
  } else {
    console.log("✅ alertas_rio: seed OK");
  }
}

async function main() {
  console.log("🚀 Rio ao Vivo — Setup Supabase");
  console.log("================================");
  console.log(`📡 URL: ${SUPABASE_URL}`);
  console.log(`🆔 Project Ref: ${PROJECT_ID ?? "(não definido)"}`);
  console.log(`🔑 Service Role: ${SERVICE_ROLE?.slice(0, 20)}...`);
  console.log(`🔐 Access Token: ${ACCESS_TOKEN ? (hasValidManagementToken(ACCESS_TOKEN) ? "configurado (PAT)" : "configurado (inválido para Management API)") : "não configurado"}`);
  console.log();

  if (ACCESS_TOKEN && PROJECT_ID) {
    console.log("🛠️  Aplicando schema via Management API...");
    await applySchemaWithAccessToken();
    console.log("✅ Schema aplicado via Management API");
    console.log();
  }

  console.log("📋 Verificando tabelas...");
  const tables = await checkTables();

  let todasExistem = true;
  for (const { table, existe, status } of tables) {
    console.log(`  ${existe ? "✅" : "❌"} ${table} (status: ${status})`);
    if (!existe) todasExistem = false;
  }

  if (!todasExistem) {
    console.log();
    console.log("⚠️  Algumas tabelas não existem.");
    console.log("   Opção A: adicione SUPABASE_ACCESS_TOKEN ao .env.local e rode `npm run setup:db`");
    console.log(`   Opção B: abra https://supabase.com/dashboard/project/${PROJECT_ID}/sql/new`);
    console.log(`   e execute o arquivo: ${schemaPath}`);
    console.log();
  } else {
    console.log();
    console.log("✅ Todas as tabelas existem!");
    console.log("📦 Inserindo dados iniciais...");
    await seedDados();
  }

  console.log();
  console.log("✨ Setup finalizado!");
}

main().catch((e) => {
  console.error("❌ Erro:", e.message);
  process.exit(1);
});

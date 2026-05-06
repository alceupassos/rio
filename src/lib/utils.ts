import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { EstagioAlerta, NivelRisco, StatusTransporte, QualidadeAgua, NivelAQI, StatusTransito } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ── Returns inline-style color values (CSS vars) ──────────────────────────

export function estagioCorStyle(estagio: EstagioAlerta): React.CSSProperties {
  const map: Record<EstagioAlerta, string> = {
    normal:  "var(--rio-teal)",
    atencao: "var(--rio-yellow)",
    alerta:  "var(--rio-orange)",
    crise:   "var(--rio-red)",
  }
  return { color: map[estagio] }
}

export function estagioCorBg(estagio: EstagioAlerta) {
  // Keep this as Tailwind classes for badge components that still use it
  return {
    normal:  "bg-[#00D896]/15 text-[#00D896] border-[#00D896]/25",
    atencao: "bg-[#FCD34D]/15 text-[#FCD34D] border-[#FCD34D]/25",
    alerta:  "bg-[#FF6B35]/15 text-[#FF6B35] border-[#FF6B35]/25",
    crise:   "bg-[#FF4757]/15 text-[#FF4757] border-[#FF4757]/25",
  }[estagio]
}

export function estagioCorDot(estagio: EstagioAlerta) {
  return {
    normal:  "bg-[#00D896]",
    atencao: "bg-[#FCD34D]",
    alerta:  "bg-[#FF6B35]",
    crise:   "bg-[#FF4757]",
  }[estagio]
}

export function nivelRiscoCorBg(nivel: NivelRisco) {
  // Returns a combined bg+text+border string; used in cn()
  // These are accent status colors which are the same in both modes
  return {
    baixo:   "bg-[#00D896]/15 text-[#00D896] border border-[#00D896]/25",
    medio:   "bg-[#FCD34D]/15 text-[#FCD34D] border border-[#FCD34D]/25",
    alto:    "bg-[#FF6B35]/15 text-[#FF6B35] border border-[#FF6B35]/25",
    critico: "bg-[#FF4757]/15 text-[#FF4757] border border-[#FF4757]/25",
  }[nivel]
}

export function nivelRiscoLabel(nivel: NivelRisco) {
  return { baixo: "Baixo", medio: "Médio", alto: "Alto", critico: "Crítico" }[nivel]
}

/** Returns a CSS variable string (use with style={{ color: ... }}) */
export function statusTransporteCssColor(status: StatusTransporte): string {
  return {
    operando:   "var(--rio-teal)",
    parcial:    "var(--rio-yellow)",
    suspenso:   "var(--rio-red)",
    programado: "var(--text-faint)",
  }[status]
}

/** @deprecated use statusTransporteCssColor for theme-aware color */
export function statusTransporteCor(status: StatusTransporte) {
  return {
    operando:   "text-[#00A878]",
    parcial:    "text-[#B45309]",
    suspenso:   "text-[#C0392B]",
    programado: "text-[#9BB5B1]",
  }[status]
}

export function statusTransporteLabel(status: StatusTransporte) {
  return {
    operando:   "Operando",
    parcial:    "Parcial",
    suspenso:   "Suspenso",
    programado: "Programado",
  }[status]
}

export function qualidadeAguaLabel(q: QualidadeAgua) {
  return { propria: "Própria", impropria: "Imprópria", regular: "Regular" }[q]
}

/** @deprecated use inline style with CSS variable */
export function qualidadeAguaCor(q: QualidadeAgua) {
  return {
    propria:   "text-[#00A878]",
    impropria: "text-[#C0392B]",
    regular:   "text-[#B45309]",
  }[q]
}

export function aqiLabel(n: NivelAQI) {
  return { bom: "Boa", moderado: "Moderada", ruim: "Ruim", "muito-ruim": "Muito Ruim", pessimo: "Péssima" }[n]
}

/** @deprecated use CSS variable */
export function aqiCor(n: NivelAQI) {
  return {
    bom:          "text-[#00A878]",
    moderado:     "text-[#B45309]",
    ruim:         "text-[#C2410C]",
    "muito-ruim": "text-[#C0392B]",
    pessimo:      "text-[#6D28D9]",
  }[n]
}

export function transitoCorBg(s: StatusTransito) {
  return {
    livre:         "bg-[#00D896]/15 text-[#00D896]",
    lento:         "bg-[#FCD34D]/15 text-[#FCD34D]",
    congestionado: "bg-[#FF6B35]/15 text-[#FF6B35]",
    parado:        "bg-[#FF4757]/15 text-[#FF4757]",
  }[s]
}

export function transitoLabel(s: StatusTransito) {
  return { livre: "Livre", lento: "Lento", congestionado: "Congestionado", parado: "Parado" }[s]
}

export function formatarHora(iso: string) {
  return new Date(iso).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
}

export function formatarDataCurta(iso: string) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })
}

export function tempoRelativo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.floor(diff / 60000)
  if (min < 1) return "agora"
  if (min < 60) return `${min}min atrás`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h}h atrás`
  return `${Math.floor(h / 24)}d atrás`
}

// ─── Clima ───────────────────────────────────────────────────────────────────

export interface ClimaAtual {
  temperatura: number;
  sensacaoTermica: number;
  humidade: number;
  pressao: number;
  velocidadeVento: number;
  direcaoVento: string;
  precipitacao: number;
  indiceUV: number;
  condicao: string;
  icone: string;
  atualizadoEm: string;
}

export interface PrevisaoClima {
  data: string;
  diaSemana: string;
  tempMin: number;
  tempMax: number;
  condicao: string;
  precipitacaoChance: number;
  indiceUV: number;
}

// ─── Alertas COR ─────────────────────────────────────────────────────────────

export type EstagioAlerta = "normal" | "atencao" | "alerta" | "crise";

export interface AlertaRio {
  id: string;
  estagio: EstagioAlerta;
  descricao: string;
  bairrosAfetados: string[];
  tipo: "chuva" | "alagamento" | "deslizamento" | "ventania" | "calor";
  inicio: string;
  previsaoFim?: string;
}

// ─── Transporte ──────────────────────────────────────────────────────────────

export type StatusTransporte = "operando" | "parcial" | "suspenso" | "programado";

export interface LinhaTransporte {
  id: string;
  nome: string;
  tipo: "metro" | "brt" | "vlt" | "supervia" | "barcas" | "teleferico";
  cor: string;
  status: StatusTransporte;
  ocorrencia?: string;
  proximaPartida?: string;
}

export interface OnibusGPS {
  linha: string;
  placa: string;
  lat: number;
  lng: number;
  velocidade: number;
  direcao: number;
  atualizadoEm: string;
}

// ─── Segurança ────────────────────────────────────────────────────────────────

export type NivelRisco = "baixo" | "medio" | "alto" | "critico";

export interface IndiceSeguranca {
  zona: string;
  bairros: string[];
  nivel: NivelRisco;
  homicidiosMes: number;
  roubosMes: number;
  furtosVeiculoMes: number;
  variacaoMesAnterior: number;
  mes: string;
  ano: number;
}

export interface OperacaoPolicial {
  id: string;
  regiao: string;
  tipo: string;
  ativa: boolean;
  impactoTransito: boolean;
  inicio: string;
}

// ─── Praias ───────────────────────────────────────────────────────────────────

export type QualidadeAgua = "propria" | "impropria" | "regular";
export type StatusBandeira = "verde" | "amarela" | "vermelha";

export interface StatusPraia {
  nome: string;
  zona: string;
  qualidadeAgua: QualidadeAgua;
  bandeira: StatusBandeira;
  temperaturaAgua: number;
  alturaOndas: number;
  lotacao: "baixa" | "media" | "alta";
  atualizadoEm: string;
}

// ─── Qualidade do Ar ─────────────────────────────────────────────────────────

export type NivelAQI = "bom" | "moderado" | "ruim" | "muito-ruim" | "pessimo";

export interface QualidadeAr {
  aqi: number;
  nivel: NivelAQI;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  so2: number;
  co: number;
  estacao: string;
  atualizadoEm: string;
}

// ─── Trânsito ─────────────────────────────────────────────────────────────────

export type StatusTransito = "livre" | "lento" | "congestionado" | "parado";

export interface AlertaTransito {
  via: string;
  status: StatusTransito;
  causa?: string;
  extensaoKm?: number;
  sentido?: string;
}

// ─── Emergência ───────────────────────────────────────────────────────────────

export interface ServicoEmergencia {
  nome: string;
  telefone: string;
  tipo: "policia" | "bombeiro" | "samu" | "defesa-civil" | "cet" | "guarda";
  tempoMedioAtendimento?: number;
  ocorrenciasAtivas?: number;
}

// ─── Notícias ─────────────────────────────────────────────────────────────────

export type CategoriaNoticia = "seguranca" | "transito" | "saude" | "clima" | "cultura" | "politica" | "geral";

export interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  fonte: string;
  categoria: CategoriaNoticia;
  url: string;
  imagemUrl?: string;
  publicadaEm: string;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardData {
  clima: ClimaAtual;
  previsao: PrevisaoClima[];
  alertas: AlertaRio[];
  transporte: LinhaTransporte[];
  seguranca: IndiceSeguranca[];
  praias: StatusPraia[];
  qualidadeAr: QualidadeAr;
  transito: AlertaTransito[];
  noticias: Noticia[];
  atualizadoEm: string;
}

// ─── Serviços urbanos e inteligência ───────────────────────────────────────

export type CategoriaServicoMonitoramento =
  | "seguranca"
  | "transito"
  | "dados"
  | "atendimento"
  | "economia"
  | "percepcao";

export type DisponibilidadeServico = "publico" | "institucional" | "parceiro" | "setorial";

export interface ServicoMonitoramento {
  id: string;
  nome: string;
  categoria: CategoriaServicoMonitoramento;
  descricao: string;
  orgao: string;
  url: string;
  disponibilidade: DisponibilidadeServico;
  tempoReal: boolean;
  cobertura: string;
  usos: string[];
  status: "ativo" | "limitado" | "experimental";
}

export interface IndicadorMovimento {
  id: string;
  segmento: string;
  recorte: string;
  indice: number;
  variacaoSemanal: number;
  tendencia: "alta" | "estavel" | "queda";
  fonte: string;
  atualizadoEm: string;
}

export interface CrimeMapPoint {
  id: string;
  type: string;
  neighborhood: string;
  lat: number;
  lng: number;
  geom: string;
  source: string;
  risk: NivelRisco;
  dateTime: string;
}

export interface PontoServicoMapa {
  id: string;
  nome: string;
  categoria: CategoriaServicoMonitoramento;
  lat: number;
  lng: number;
  emoji: string;
  descricao: string;
  url: string;
}

export interface ResumoMonitoramento {
  servicosAoVivo: number;
  fontesOficiais: number;
  operacoesAtivas: number;
  camerasUrbanas: number;
  portaisDigitais: number;
  chamadosUrbanos: number;
  hotspotsCriminais: number;
  indiceMovimentoMedio: number;
  atualizadoEm: string;
}

export type TipoEventoRio = "funk" | "rock" | "samba" | "bloco" | "carnaval" | "festival" | "show" | "clube";

export interface CameraAoVivo {
  id: string;
  nome: string;
  bairro: string;
  zona: string;
  categoria: "orla" | "transito" | "evento" | "turismo";
  lat: number;
  lng: number;
  url: string;
  origem: string;
  disponibilidade: "publica" | "institucional" | "agregador";
  status: "online" | "referencia" | "privada";
}

export interface EventoRio {
  id: string;
  name: string;
  type: TipoEventoRio;
  venue: string;
  neighborhood: string;
  address: string;
  latitude: number;
  longitude: number;
  startDatetime: string;
  endDatetime: string;
  estimatedAttendance: number;
  accessType: string;
  organizerName: string;
  websiteUrl?: string;
  ticketUrl?: string;
  isLarge: boolean;
  isStreet: boolean;
  status: "confirmed" | "canceled" | "postponed" | "in_progress";
  expectedImpact: "baixo" | "medio" | "alto" | "critico";
}

export interface EventoRioFilters {
  neighborhood?: string;
  eventType?: TipoEventoRio | "";
  periodo?: "24h" | "7d" | "30d" | "all";
  isLarge?: boolean;
  isStreet?: boolean;
}

export type MapaRioMode = "full" | "events-only" | "risk-heatmap";

export interface ImpactoBairro {
  neighborhood: string;
  crimeCount: number;
  eventAttendance: number;
  heavyTrafficCount: number;
  activeEvents: number;
  nightEvents: number;
  streetEvents: number;
  funkEvents: number;
  riskScore: number;
  riskLevel: NivelRisco;
}

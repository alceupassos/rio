import type {
  ClimaAtual, PrevisaoClima, AlertaRio, LinhaTransporte,
  IndiceSeguranca, StatusPraia, QualidadeAr, AlertaTransito,
  Noticia, ServicoEmergencia,
} from "@/types";

export const mockClima: ClimaAtual = {
  temperatura: 32,
  sensacaoTermica: 38,
  humidade: 72,
  pressao: 1012,
  velocidadeVento: 18,
  direcaoVento: "NE",
  precipitacao: 0,
  indiceUV: 11,
  condicao: "Parcialmente Nublado",
  icone: "partly-cloudy",
  atualizadoEm: new Date().toISOString(),
};

export const mockPrevisao: PrevisaoClima[] = [
  { data: "2026-05-06", diaSemana: "Ter", tempMin: 24, tempMax: 33, condicao: "Sol", precipitacaoChance: 10, indiceUV: 11 },
  { data: "2026-05-07", diaSemana: "Qua", tempMin: 23, tempMax: 31, condicao: "Nublado", precipitacaoChance: 40, indiceUV: 8 },
  { data: "2026-05-08", diaSemana: "Qui", tempMin: 21, tempMax: 28, condicao: "Chuva", precipitacaoChance: 80, indiceUV: 4 },
  { data: "2026-05-09", diaSemana: "Sex", tempMin: 22, tempMax: 30, condicao: "Chuva Fraca", precipitacaoChance: 60, indiceUV: 6 },
  { data: "2026-05-10", diaSemana: "Sáb", tempMin: 23, tempMax: 32, condicao: "Sol", precipitacaoChance: 15, indiceUV: 10 },
  { data: "2026-05-11", diaSemana: "Dom", tempMin: 24, tempMax: 34, condicao: "Sol", precipitacaoChance: 5, indiceUV: 12 },
  { data: "2026-05-12", diaSemana: "Seg", tempMin: 25, tempMax: 35, condicao: "Parcialmente Nublado", precipitacaoChance: 20, indiceUV: 11 },
];

export const mockAlertas: AlertaRio[] = [
  {
    id: "1",
    estagio: "atencao",
    descricao: "Previsão de chuva forte para a tarde. Risco de alagamentos em vias de baixada.",
    bairrosAfetados: ["Centro", "Méier", "Madureira", "Ilha do Governador"],
    tipo: "chuva",
    inicio: new Date().toISOString(),
    previsaoFim: new Date(Date.now() + 6 * 3600000).toISOString(),
  },
  {
    id: "2",
    estagio: "normal",
    descricao: "Condições climáticas estáveis na Zona Sul.",
    bairrosAfetados: [],
    tipo: "chuva",
    inicio: new Date().toISOString(),
  },
];

export const mockTransporte: LinhaTransporte[] = [
  { id: "m1", nome: "Linha 1 — Laranja", tipo: "metro", cor: "#E85D04", status: "operando" },
  { id: "m2", nome: "Linha 2 — Verde", tipo: "metro", cor: "#16A34A", status: "operando" },
  { id: "m4", nome: "Linha 4 — Amarela", tipo: "metro", cor: "#CA8A04", status: "parcial", ocorrencia: "Intervalo ampliado entre trens" },
  { id: "brt1", nome: "Transcarioca", tipo: "brt", cor: "#1D4ED8", status: "operando" },
  { id: "brt2", nome: "Transoeste", tipo: "brt", cor: "#1D4ED8", status: "operando" },
  { id: "brt3", nome: "Transbrasil", tipo: "brt", cor: "#1D4ED8", status: "parcial", ocorrencia: "Desvio na Av. Brasil km 12" },
  { id: "brt4", nome: "Transolímpica", tipo: "brt", cor: "#1D4ED8", status: "operando" },
  { id: "vlt1", nome: "VLT Carioca", tipo: "vlt", cor: "#CA8A04", status: "operando" },
  { id: "sv1", nome: "SuperVia — Deodoro", tipo: "supervia", cor: "#DC2626", status: "operando" },
  { id: "sv2", nome: "SuperVia — Santa Cruz", tipo: "supervia", cor: "#DC2626", status: "suspenso", ocorrencia: "Manutenção emergencial na via" },
  { id: "sv3", nome: "SuperVia — Belford Roxo", tipo: "supervia", cor: "#DC2626", status: "operando" },
  { id: "b1", nome: "Barcas Rio–Niterói", tipo: "barcas", cor: "#0369A1", status: "operando" },
  { id: "b2", nome: "Barcas Rio–Paquetá", tipo: "barcas", cor: "#0369A1", status: "operando" },
  { id: "tel1", nome: "Teleférico Alemão", tipo: "teleferico", cor: "#7C3AED", status: "operando" },
];

export const mockSeguranca: IndiceSeguranca[] = [
  { zona: "Zona Sul", bairros: ["Ipanema", "Leblon", "Copacabana", "Botafogo"], nivel: "medio", homicidiosMes: 3, roubosMes: 142, furtosVeiculoMes: 28, variacaoMesAnterior: -5, mes: "Abril", ano: 2026 },
  { zona: "Centro", bairros: ["Centro", "Lapa", "Santa Teresa", "Glória"], nivel: "alto", homicidiosMes: 8, roubosMes: 310, furtosVeiculoMes: 65, variacaoMesAnterior: 2, mes: "Abril", ano: 2026 },
  { zona: "Zona Norte", bairros: ["Tijuca", "Méier", "Madureira", "Engenho Novo"], nivel: "alto", homicidiosMes: 18, roubosMes: 480, furtosVeiculoMes: 112, variacaoMesAnterior: -8, mes: "Abril", ano: 2026 },
  { zona: "Zona Oeste", bairros: ["Campo Grande", "Bangu", "Santa Cruz", "Realengo"], nivel: "critico", homicidiosMes: 34, roubosMes: 620, furtosVeiculoMes: 187, variacaoMesAnterior: 12, mes: "Abril", ano: 2026 },
  { zona: "Barra/Jacarepaguá", bairros: ["Barra da Tijuca", "Recreio", "Jacarepaguá"], nivel: "baixo", homicidiosMes: 2, roubosMes: 88, furtosVeiculoMes: 22, variacaoMesAnterior: -3, mes: "Abril", ano: 2026 },
];

export const mockPraias: StatusPraia[] = [
  { nome: "Copacabana", zona: "Zona Sul", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 24, alturaOndas: 0.8, lotacao: "alta", atualizadoEm: new Date().toISOString() },
  { nome: "Ipanema", zona: "Zona Sul", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 24, alturaOndas: 1.0, lotacao: "alta", atualizadoEm: new Date().toISOString() },
  { nome: "Leblon", zona: "Zona Sul", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 24, alturaOndas: 0.9, lotacao: "media", atualizadoEm: new Date().toISOString() },
  { nome: "Barra da Tijuca", zona: "Barra", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 23, alturaOndas: 1.2, lotacao: "media", atualizadoEm: new Date().toISOString() },
  { nome: "Recreio", zona: "Barra", qualidadeAgua: "propria", bandeira: "verde", temperaturaAgua: 23, alturaOndas: 1.4, lotacao: "baixa", atualizadoEm: new Date().toISOString() },
  { nome: "Flamengo", zona: "Zona Sul", qualidadeAgua: "impropria", bandeira: "vermelha", temperaturaAgua: 23, alturaOndas: 0.3, lotacao: "baixa", atualizadoEm: new Date().toISOString() },
  { nome: "Botafogo", zona: "Zona Sul", qualidadeAgua: "impropria", bandeira: "vermelha", temperaturaAgua: 23, alturaOndas: 0.2, lotacao: "baixa", atualizadoEm: new Date().toISOString() },
  { nome: "São Conrado", zona: "Zona Sul", qualidadeAgua: "regular", bandeira: "amarela", temperaturaAgua: 24, alturaOndas: 1.1, lotacao: "baixa", atualizadoEm: new Date().toISOString() },
];

export const mockQualidadeAr: QualidadeAr = {
  aqi: 42,
  nivel: "bom",
  pm25: 12.4,
  pm10: 28.6,
  o3: 38.2,
  no2: 41.1,
  so2: 5.2,
  co: 0.8,
  estacao: "Centro — Praça XV",
  atualizadoEm: new Date().toISOString(),
};

export const mockTransito: AlertaTransito[] = [
  { via: "Av. Brasil (sentido Centro)", status: "congestionado", causa: "Acidente na km 14", extensaoKm: 4.2 },
  { via: "Linha Amarela (saída Fundão)", status: "lento", extensaoKm: 2.1 },
  { via: "Túnel Santa Bárbara", status: "livre" },
  { via: "Av. Presidente Vargas", status: "lento", causa: "Obras", extensaoKm: 1.5 },
  { via: "Ponte Rio-Niterói (sentido Niterói)", status: "congestionado", extensaoKm: 3.0 },
  { via: "Lagoa-Barra (sentido Barra)", status: "livre" },
  { via: "Av. das Américas", status: "lento", extensaoKm: 1.8 },
  { via: "Estrada dos Bandeirantes", status: "livre" },
];

export const mockNoticias: Noticia[] = [
  { id: "1", titulo: "Operação policial reduz criminalidade em 12% na Zona Norte", resumo: "Ação conjunta PM e Civil resultou em 34 prisões durante o fim de semana.", fonte: "G1 Rio", categoria: "seguranca", url: "#", publicadaEm: new Date(Date.now() - 3600000).toISOString() },
  { id: "2", titulo: "Chuvas previstas para esta tarde podem causar alagamentos no Centro", resumo: "AlertaRio emitiu estágio de Atenção para seis bairros da região central.", fonte: "O Globo", categoria: "clima", url: "#", publicadaEm: new Date(Date.now() - 7200000).toISOString() },
  { id: "3", titulo: "Metrô Rio amplia horário de funcionamento aos fins de semana", resumo: "A partir de junho, linhas 1 e 2 operarão até a meia-noite aos domingos.", fonte: "Band Rio", categoria: "transito", url: "#", publicadaEm: new Date(Date.now() - 10800000).toISOString() },
  { id: "4", titulo: "Praias de Copacabana e Ipanema estão próprias para banho", resumo: "INEA confirma boa qualidade da água nas principais praias da Zona Sul.", fonte: "G1 Rio", categoria: "saude", url: "#", publicadaEm: new Date(Date.now() - 14400000).toISOString() },
  { id: "5", titulo: "Festival Bossa Nova celebra 67 anos do gênero em Ipanema", resumo: "Evento gratuito acontece no calçadão da Vieira Souto neste sábado.", fonte: "Riotur", categoria: "cultura", url: "#", publicadaEm: new Date(Date.now() - 18000000).toISOString() },
];

export const mockEmergencia: ServicoEmergencia[] = [
  { nome: "SAMU", telefone: "192", tipo: "samu", tempoMedioAtendimento: 12, ocorrenciasAtivas: 23 },
  { nome: "Bombeiros", telefone: "193", tipo: "bombeiro", tempoMedioAtendimento: 8, ocorrenciasAtivas: 7 },
  { nome: "Polícia Militar", telefone: "190", tipo: "policia", ocorrenciasAtivas: 142 },
  { nome: "Defesa Civil", telefone: "199", tipo: "defesa-civil", ocorrenciasAtivas: 3 },
  { nome: "CET-Rio", telefone: "1746", tipo: "cet", ocorrenciasAtivas: 18 },
  { nome: "Guarda Municipal", telefone: "153", tipo: "guarda", ocorrenciasAtivas: 31 },
];

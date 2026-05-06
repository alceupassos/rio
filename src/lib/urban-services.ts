import type {
  CameraAoVivo,
  CrimeMapPoint,
  EventoRio,
  ImpactoBairro,
  IndicadorMovimento,
  OperacaoPolicial,
  PontoServicoMapa,
  ResumoMonitoramento,
  ServicoMonitoramento,
} from "@/types";

export const servicosMonitoramento: ServicoMonitoramento[] = [
  {
    id: "civitas",
    nome: "CIVITAS",
    categoria: "seguranca",
    descricao: "Central de inteligência urbana com câmeras, IA, drones e apoio às operações da cidade.",
    orgao: "Prefeitura do Rio",
    url: "https://civitas.rio",
    disponibilidade: "institucional",
    tempoReal: true,
    cobertura: "Cidade do Rio de Janeiro",
    usos: ["segurança urbana", "resposta operacional", "aglomerações", "eventos"],
    status: "ativo",
  },
  {
    id: "cta-cet-rio",
    nome: "CTA / CET-Rio",
    categoria: "transito",
    descricao: "Monitoramento em tempo real de trânsito com câmeras, boletins e apoio operacional de semáforos.",
    orgao: "CET-Rio / Prefeitura do Rio",
    url: "https://www.rio.rj.gov.br/web/guest/exibeconteudo?id=8719876",
    disponibilidade: "publico",
    tempoReal: true,
    cobertura: "Principais vias e corredores urbanos",
    usos: ["situação viária", "deslocamento", "operações de tráfego"],
    status: "ativo",
  },
  {
    id: "radar-g1-waze",
    nome: "Radar G1 / Waze",
    categoria: "transito",
    descricao: "Visualização em tempo quase real da velocidade do trânsito e ocorrências compartilhadas por motoristas.",
    orgao: "G1 / Waze",
    url: "https://g1.globo.com/rj/rio-de-janeiro/transito/radar-g1/",
    disponibilidade: "parceiro",
    tempoReal: true,
    cobertura: "Grande Rio e vias expressas",
    usos: ["velocidade média", "rotas", "alertas colaborativos"],
    status: "ativo",
  },
  {
    id: "fronteiras-digitais",
    nome: "Fronteiras Digitais",
    categoria: "seguranca",
    descricao: "Portais inteligentes de leitura de placas e controle urbano para cerco eletrônico e investigação.",
    orgao: "Prefeitura do Rio / Segurança Integrada",
    url: "https://civitas.rio",
    disponibilidade: "institucional",
    tempoReal: true,
    cobertura: "Acessos estratégicos à cidade",
    usos: ["veículos suspeitos", "placas clonadas", "cerco eletrônico"],
    status: "ativo",
  },
  {
    id: "1746",
    nome: "Central 1746",
    categoria: "atendimento",
    descricao: "Canal público para registrar solicitações urbanas, iluminação, limpeza, trânsito e zeladoria por bairro.",
    orgao: "Prefeitura do Rio",
    url: "https://www.1746.rio",
    disponibilidade: "publico",
    tempoReal: true,
    cobertura: "Bairros do município",
    usos: ["chamados urbanos", "demanda por bairro", "acompanhamento cidadão"],
    status: "ativo",
  },
  {
    id: "disque-denuncia",
    nome: "Disque Denúncia",
    categoria: "seguranca",
    descricao: "Canal de denúncias que pode alimentar ações policiais e monitoramento operacional integrado.",
    orgao: "Disque Denúncia RJ",
    url: "https://disquedenuncia.org.br",
    disponibilidade: "publico",
    tempoReal: true,
    cobertura: "Estado do Rio de Janeiro",
    usos: ["denúncias anônimas", "apoio a operações", "inteligência policial"],
    status: "ativo",
  },
  {
    id: "isp-cidades",
    nome: "ISP Cidades",
    categoria: "dados",
    descricao: "Painel com indicadores comparáveis para os 92 municípios fluminenses, incluindo violência e espaço público.",
    orgao: "Instituto de Segurança Pública",
    url: "https://www.ispvisualizacao.rj.gov.br/",
    disponibilidade: "publico",
    tempoReal: false,
    cobertura: "92 municípios do RJ",
    usos: ["análise territorial", "benchmark municipal", "gestão pública"],
    status: "ativo",
  },
  {
    id: "isp-visualizacao",
    nome: "ISP Visualização",
    categoria: "dados",
    descricao: "Dashboards por área, bairros e séries históricas de segurança com atualização recorrente.",
    orgao: "Instituto de Segurança Pública",
    url: "https://www.ispvisualizacao.rj.gov.br/Monitoramento.html",
    disponibilidade: "publico",
    tempoReal: false,
    cobertura: "Bairros, áreas e UPPs",
    usos: ["monitoramento por área", "jornalismo de dados", "pesquisa"],
    status: "ativo",
  },
  {
    id: "base-dos-dados",
    nome: "Base dos Dados",
    categoria: "dados",
    descricao: "Espelha e organiza bases públicas em SQL/CSV para consultas analíticas e pipelines automatizados.",
    orgao: "Base dos Dados",
    url: "https://basedosdados.org",
    disponibilidade: "publico",
    tempoReal: false,
    cobertura: "Bases nacionais e estaduais",
    usos: ["SQL analítico", "pipelines", "integração de dados"],
    status: "ativo",
  },
  {
    id: "rede-observatorios",
    nome: "Rede de Observatórios de Segurança",
    categoria: "percepcao",
    descricao: "Monitoramento jornalístico e analítico da violência, operações e percepção pública sobre segurança.",
    orgao: "Rede de Observatórios",
    url: "https://observatorioseguranca.com.br",
    disponibilidade: "publico",
    tempoReal: false,
    cobertura: "Estado do Rio de Janeiro",
    usos: ["monitoramento jornalístico", "debate público", "pesquisa aplicada"],
    status: "ativo",
  },
  {
    id: "abrasel-sindrio",
    nome: "Abrasel-RJ / SindRio",
    categoria: "economia",
    descricao: "Indicadores setoriais de bares e restaurantes usados para acompanhar faturamento, emprego e movimento.",
    orgao: "Abrasel-RJ / SindRio",
    url: "https://sindrio.com.br",
    disponibilidade: "setorial",
    tempoReal: false,
    cobertura: "Bairros comerciais e boêmios",
    usos: ["movimento em bares", "sazonalidade", "demanda local"],
    status: "ativo",
  },
  {
    id: "sentinela",
    nome: "Programa Sentinela",
    categoria: "seguranca",
    descricao: "Rede privada de monitoramento com câmeras residenciais e comerciais integradas a centrais 24h.",
    orgao: "Rede privada integrada",
    url: "https://www.programasentinela.com.br",
    disponibilidade: "setorial",
    tempoReal: true,
    cobertura: "Condomínios, comércio e residências",
    usos: ["monitoramento privado", "alertas 24h", "segurança patrimonial"],
    status: "ativo",
  },
];

export const camerasAoVivo: CameraAoVivo[] = [
  {
    id: "cam-copa-orla",
    nome: "Orla de Copacabana",
    bairro: "Copacabana",
    zona: "Zona Sul",
    categoria: "orla",
    lat: -22.9715,
    lng: -43.1823,
    url: "https://www.copacabana.com/webcam/",
    origem: "Agregador de orla / câmeras públicas",
    disponibilidade: "agregador",
    status: "online",
  },
  {
    id: "cam-ipanema-orla",
    nome: "Orla de Ipanema",
    bairro: "Ipanema",
    zona: "Zona Sul",
    categoria: "orla",
    lat: -22.9868,
    lng: -43.1994,
    url: "https://www.skylinewebcams.com/pt/webcam/brasil/rio-de-janeiro/rio-de-janeiro/ipanema.html",
    origem: "Agregador de webcams",
    disponibilidade: "agregador",
    status: "online",
  },
  {
    id: "cam-barra-orla",
    nome: "Praia da Barra 24h",
    bairro: "Barra da Tijuca",
    zona: "Zona Oeste",
    categoria: "orla",
    lat: -23.0132,
    lng: -43.2951,
    url: "https://www.skylinewebcams.com/pt/webcam/brasil/rio-de-janeiro/rio-de-janeiro/barra-da-tijuca.html",
    origem: "Agregador de webcams",
    disponibilidade: "agregador",
    status: "online",
  },
  {
    id: "cam-cet-tunel",
    nome: "Câmera viária CTA / CET-Rio",
    bairro: "Centro",
    zona: "Centro",
    categoria: "transito",
    lat: -22.9119,
    lng: -43.2003,
    url: "https://transitoaovivo.com/",
    origem: "TransitoAoVivo / COR-Rio",
    disponibilidade: "agregador",
    status: "referencia",
  },
  {
    id: "cam-evento-sambodromo",
    nome: "Entorno do Sambódromo",
    bairro: "Cidade Nova",
    zona: "Centro",
    categoria: "evento",
    lat: -22.9111,
    lng: -43.1967,
    url: "https://cor.rio",
    origem: "COR-Rio / operação especial",
    disponibilidade: "institucional",
    status: "referencia",
  },
];

export const eventosRio: EventoRio[] = [
  {
    id: "evt-funk-lapa",
    name: "Baile Funk da Lapa Connection",
    type: "funk",
    venue: "Circuito da Lapa",
    neighborhood: "Lapa",
    address: "Arcos da Lapa, Centro, Rio de Janeiro",
    latitude: -22.9137,
    longitude: -43.1825,
    startDatetime: new Date(Date.now() + 6 * 60 * 60_000).toISOString(),
    endDatetime: new Date(Date.now() + 12 * 60 * 60_000).toISOString(),
    estimatedAttendance: 9000,
    accessType: "publico livre",
    organizerName: "Coletivo cultural Lapa",
    websiteUrl: "https://www.dancefloor.com.br/",
    ticketUrl: "https://www.dancefloor.com.br/",
    isLarge: true,
    isStreet: true,
    status: "confirmed",
    expectedImpact: "critico",
  },
  {
    id: "evt-rock-rio",
    name: "Show internacional na Praça da Apoteose",
    type: "show",
    venue: "Praça da Apoteose",
    neighborhood: "Cidade Nova",
    address: "Praça da Apoteose, Centro, Rio de Janeiro",
    latitude: -22.9114,
    longitude: -43.1981,
    startDatetime: new Date(Date.now() + 30 * 60 * 60_000).toISOString(),
    endDatetime: new Date(Date.now() + 35 * 60 * 60_000).toISOString(),
    estimatedAttendance: 22000,
    accessType: "com ingresso",
    organizerName: "Produtora Arena Rio",
    websiteUrl: "https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro",
    ticketUrl: "https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro",
    isLarge: true,
    isStreet: false,
    status: "confirmed",
    expectedImpact: "alto",
  },
  {
    id: "evt-samba-pedra",
    name: "Roda de Samba da Pedra do Sal",
    type: "samba",
    venue: "Pedra do Sal",
    neighborhood: "Saúde",
    address: "Pedra do Sal, Saúde, Rio de Janeiro",
    latitude: -22.8978,
    longitude: -43.1849,
    startDatetime: new Date(Date.now() + 20 * 60 * 60_000).toISOString(),
    endDatetime: new Date(Date.now() + 26 * 60 * 60_000).toISOString(),
    estimatedAttendance: 3500,
    accessType: "publico livre",
    organizerName: "Circuito Samba Saúde",
    websiteUrl: "https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro",
    isLarge: false,
    isStreet: true,
    status: "confirmed",
    expectedImpact: "medio",
  },
  {
    id: "evt-bloco-zs",
    name: "Bloco de rua Orla em Movimento",
    type: "bloco",
    venue: "Posto 9",
    neighborhood: "Ipanema",
    address: "Avenida Vieira Souto, Ipanema, Rio de Janeiro",
    latitude: -22.9861,
    longitude: -43.2043,
    startDatetime: new Date(Date.now() + 48 * 60 * 60_000).toISOString(),
    endDatetime: new Date(Date.now() + 53 * 60 * 60_000).toISOString(),
    estimatedAttendance: 12000,
    accessType: "publico livre",
    organizerName: "Agenda Carnaval Rio",
    websiteUrl: "https://www.dancefloor.com.br/",
    isLarge: true,
    isStreet: true,
    status: "confirmed",
    expectedImpact: "alto",
  },
  {
    id: "evt-festival-barra",
    name: "Festival Urbano da Barra",
    type: "festival",
    venue: "Arena Barra",
    neighborhood: "Barra da Tijuca",
    address: "Avenida Lúcio Costa, Barra da Tijuca, Rio de Janeiro",
    latitude: -23.0103,
    longitude: -43.3476,
    startDatetime: new Date(Date.now() + 72 * 60 * 60_000).toISOString(),
    endDatetime: new Date(Date.now() + 79 * 60 * 60_000).toISOString(),
    estimatedAttendance: 18000,
    accessType: "com ingresso",
    organizerName: "Festival Urbano Rio",
    websiteUrl: "https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro",
    ticketUrl: "https://www.songkick.com/metro-areas/26330-brazil-rio-de-janeiro",
    isLarge: true,
    isStreet: false,
    status: "confirmed",
    expectedImpact: "alto",
  },
];

function calcularNivelPorScore(score: number): ImpactoBairro["riskLevel"] {
  if (score >= 12) return "critico";
  if (score >= 7) return "alto";
  if (score >= 3) return "medio";
  return "baixo";
}

export function buildImpactoBairros(): ImpactoBairro[] {
  const bairros = new Map<string, ImpactoBairro>();

  const garantir = (neighborhood: string) => {
    if (!bairros.has(neighborhood)) {
      bairros.set(neighborhood, {
        neighborhood,
        crimeCount: 0,
        eventAttendance: 0,
        heavyTrafficCount: 0,
        activeEvents: 0,
        nightEvents: 0,
        streetEvents: 0,
        funkEvents: 0,
        riskScore: 0,
        riskLevel: "baixo",
      });
    }

    return bairros.get(neighborhood)!;
  };

  crimeMapPoints.forEach((crime) => {
    const bairro = garantir(crime.neighborhood);
    bairro.crimeCount += crime.risk === "critico" ? 3 : crime.risk === "alto" ? 2 : 1;
  });

  eventosRio.forEach((event) => {
    const bairro = garantir(event.neighborhood);
    const hour = new Date(event.startDatetime).getHours();
    const isNight = hour >= 22 || hour <= 5;

    bairro.eventAttendance += event.estimatedAttendance;
    bairro.activeEvents += 1;
    bairro.heavyTrafficCount += event.isLarge ? 2 : 1;
    bairro.streetEvents += event.isStreet ? 1 : 0;
    bairro.funkEvents += event.type === "funk" ? 1 : 0;
    bairro.nightEvents += isNight ? 1 : 0;
  });

  return Array.from(bairros.values())
    .map((bairro) => {
      const score =
        bairro.crimeCount * 0.45 +
        bairro.heavyTrafficCount * 0.8 +
        bairro.activeEvents * 0.6 +
        bairro.streetEvents * 1.3 +
        bairro.nightEvents * 1.1 +
        bairro.funkEvents * 1.8 +
        bairro.eventAttendance * 0.00012;

      return {
        ...bairro,
        riskScore: Number(score.toFixed(2)),
        riskLevel: calcularNivelPorScore(score),
      };
    })
    .sort((a, b) => b.riskScore - a.riskScore);
}

export const indicadoresMovimento: IndicadorMovimento[] = [
  {
    id: "bares-zona-sul",
    segmento: "Bares e restaurantes",
    recorte: "Zona Sul",
    indice: 118,
    variacaoSemanal: 6.4,
    tendencia: "alta",
    fonte: "Abrasel-RJ / SindRio",
    atualizadoEm: new Date().toISOString(),
  },
  {
    id: "vida-noturna-lapa",
    segmento: "Vida noturna",
    recorte: "Lapa e Centro",
    indice: 132,
    variacaoSemanal: 9.1,
    tendencia: "alta",
    fonte: "Abrasel-RJ / monitoramento jornalístico",
    atualizadoEm: new Date().toISOString(),
  },
  {
    id: "orla-eventos",
    segmento: "Fluxo turístico",
    recorte: "Orla Zona Sul",
    indice: 109,
    variacaoSemanal: 2.7,
    tendencia: "estavel",
    fonte: "Riotur / noticiário setorial",
    atualizadoEm: new Date().toISOString(),
  },
  {
    id: "barra-eventos",
    segmento: "Eventos e ocupação urbana",
    recorte: "Barra e Jacarepaguá",
    indice: 97,
    variacaoSemanal: -1.8,
    tendencia: "queda",
    fonte: "Mercado local / SindRio",
    atualizadoEm: new Date().toISOString(),
  },
];

export const operacoesUrbanas: OperacaoPolicial[] = [
  {
    id: "op-penha",
    regiao: "Complexo da Penha",
    tipo: "Operação policial com impacto viário",
    ativa: true,
    impactoTransito: true,
    inicio: new Date(Date.now() - 90 * 60_000).toISOString(),
  },
  {
    id: "op-maré",
    regiao: "Maré / Linha Vermelha",
    tipo: "Monitoramento intensificado e bloqueios pontuais",
    ativa: true,
    impactoTransito: true,
    inicio: new Date(Date.now() - 3 * 60 * 60_000).toISOString(),
  },
  {
    id: "op-centro",
    regiao: "Centro / área boêmia",
    tipo: "Ação preventiva em eventos e vida noturna",
    ativa: false,
    impactoTransito: false,
    inicio: new Date(Date.now() - 14 * 60 * 60_000).toISOString(),
  },
];

export const crimeMapPoints: CrimeMapPoint[] = [
  {
    id: "crime-centro",
    type: "Roubo a transeunte",
    neighborhood: "Centro",
    lat: -22.9035,
    lng: -43.2096,
    geom: "POINT(-43.2096 -22.9035)",
    source: "ISP Visualização",
    risk: "alto",
    dateTime: new Date(Date.now() - 2 * 60 * 60_000).toISOString(),
  },
  {
    id: "crime-tijuca",
    type: "Roubo de veículo",
    neighborhood: "Tijuca",
    lat: -22.9243,
    lng: -43.2336,
    geom: "POINT(-43.2336 -22.9243)",
    source: "ISPDados",
    risk: "alto",
    dateTime: new Date(Date.now() - 5 * 60 * 60_000).toISOString(),
  },
  {
    id: "crime-madureira",
    type: "Operação policial",
    neighborhood: "Madureira",
    lat: -22.8739,
    lng: -43.3398,
    geom: "POINT(-43.3398 -22.8739)",
    source: "Rede de Observatórios",
    risk: "critico",
    dateTime: new Date(Date.now() - 70 * 60_000).toISOString(),
  },
  {
    id: "crime-copacabana",
    type: "Furto em área turística",
    neighborhood: "Copacabana",
    lat: -22.9711,
    lng: -43.1822,
    geom: "POINT(-43.1822 -22.9711)",
    source: "ISP Cidades",
    risk: "medio",
    dateTime: new Date(Date.now() - 8 * 60 * 60_000).toISOString(),
  },
  {
    id: "crime-barra",
    type: "Alerta de veículo suspeito",
    neighborhood: "Barra da Tijuca",
    lat: -23.0046,
    lng: -43.3659,
    geom: "POINT(-43.3659 -23.0046)",
    source: "Fronteiras Digitais",
    risk: "baixo",
    dateTime: new Date(Date.now() - 45 * 60_000).toISOString(),
  },
  {
    id: "crime-lapa",
    type: "Concentração pós-evento",
    neighborhood: "Lapa",
    lat: -22.9139,
    lng: -43.1823,
    geom: "POINT(-43.1823 -22.9139)",
    source: "CIVITAS",
    risk: "medio",
    dateTime: new Date(Date.now() - 100 * 60_000).toISOString(),
  },
];

export const pontosServicoMapa: PontoServicoMapa[] = [
  {
    id: "pt-civitas",
    nome: "CIVITAS",
    categoria: "seguranca",
    lat: -22.9068,
    lng: -43.1729,
    emoji: "🎥",
    descricao: "Camadas de inteligência urbana, monitoramento e resposta operacional.",
    url: "https://civitas.rio",
  },
  {
    id: "pt-cet",
    nome: "CTA / CET-Rio",
    categoria: "transito",
    lat: -22.9096,
    lng: -43.1963,
    emoji: "🚦",
    descricao: "Centro de monitoramento viário, semáforos e incidentes de trânsito.",
    url: "https://www.rio.rj.gov.br/",
  },
  {
    id: "pt-1746",
    nome: "Central 1746",
    categoria: "atendimento",
    lat: -22.9084,
    lng: -43.1967,
    emoji: "📞",
    descricao: "Registro e acompanhamento de chamados urbanos por bairro.",
    url: "https://www.1746.rio",
  },
  {
    id: "pt-isp",
    nome: "ISP Visualização",
    categoria: "dados",
    lat: -22.9038,
    lng: -43.1785,
    emoji: "📊",
    descricao: "Painéis territoriais de segurança e séries históricas.",
    url: "https://www.ispvisualizacao.rj.gov.br/Monitoramento.html",
  },
  {
    id: "pt-disque",
    nome: "Disque Denúncia",
    categoria: "seguranca",
    lat: -22.9122,
    lng: -43.1752,
    emoji: "☎️",
    descricao: "Canal de denúncias integrado a operações e monitoramento.",
    url: "https://disquedenuncia.org.br",
  },
];

export function buildResumoMonitoramento(): ResumoMonitoramento {
  return {
    servicosAoVivo: servicosMonitoramento.filter((servico) => servico.tempoReal).length,
    fontesOficiais: servicosMonitoramento.filter((servico) => servico.disponibilidade !== "setorial").length,
    operacoesAtivas: operacoesUrbanas.filter((operacao) => operacao.ativa).length,
    camerasUrbanas: 76,
    portaisDigitais: 56,
    chamadosUrbanos: 214,
    hotspotsCriminais: crimeMapPoints.length,
    indiceMovimentoMedio: Math.round(
      indicadoresMovimento.reduce((acc, item) => acc + item.indice, 0) / indicadoresMovimento.length
    ),
    atualizadoEm: new Date().toISOString(),
  };
}

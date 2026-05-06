"use client";

import useSWR from "swr";
import {
  mockClima, mockPrevisao, mockAlertas, mockTransporte,
  mockSeguranca, mockPraias, mockQualidadeAr, mockTransito,
  mockNoticias, mockEmergencia,
} from "@/lib/mock-data";
import {
  buildResumoMonitoramento,
  buildImpactoBairros,
  camerasAoVivo,
  crimeMapPoints,
  eventosRio,
  indicadoresMovimento,
  operacoesUrbanas,
  pontosServicoMapa,
  servicosMonitoramento,
} from "@/lib/urban-services";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

// Clima — atualiza a cada 15 min
export function useClima() {
  const { data, error, isLoading } = useSWR("/api/clima", fetcher, {
    refreshInterval: 900_000,
    fallbackData: { clima: mockClima, previsao: mockPrevisao, fonte: "mock" },
  });
  return {
    clima: data?.clima ?? mockClima,
    previsao: data?.previsao ?? mockPrevisao,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

export function useCamerasAoVivo() {
  const { data, error, isLoading } = useSWR("/api/cameras", fetcher, {
    refreshInterval: 600_000,
    fallbackData: { cameras: camerasAoVivo, total: camerasAoVivo.length, fonte: "mock" },
  });

  return {
    cameras: data?.cameras ?? camerasAoVivo,
    total: data?.total ?? camerasAoVivo.length,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

export function useEventosRio(query?: string) {
  const url = query ? `/api/event?${query}` : "/api/event";
  const { data, error, isLoading } = useSWR(url, fetcher, {
    refreshInterval: 300_000,
    fallbackData: { data: eventosRio, total: eventosRio.length, fonte: "mock" },
  });

  return {
    eventos: data?.data ?? eventosRio,
    total: data?.total ?? eventosRio.length,
    source: data?.source,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

export function useImpactoEventos() {
  const { data, error, isLoading } = useSWR("/api/event/impact", fetcher, {
    refreshInterval: 300_000,
    fallbackData: { impact: buildImpactoBairros(), fonte: "mock" },
  });

  return {
    impact: data?.impact ?? buildImpactoBairros(),
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

// Alertas COR — atualiza a cada 2 min
export function useAlertas() {
  const { data, error, isLoading } = useSWR("/api/alertas", fetcher, {
    refreshInterval: 120_000,
    fallbackData: { alertas: mockAlertas, estagioGlobal: "atencao", fonte: "mock" },
  });
  return {
    alertas: data?.alertas ?? mockAlertas,
    estagioGlobal: data?.estagioGlobal ?? "atencao",
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

// Transporte GPS — atualiza a cada 30s
export function useTransporte() {
  const { data, error, isLoading } = useSWR("/api/transporte", fetcher, {
    refreshInterval: 30_000,
    fallbackData: { totalVeiculos: 0, topLinhas: [], amostra: [], fonte: "mock" },
  });
  return {
    gps: data,
    linhas: mockTransporte, // Status das linhas ainda é mock (requer scraping)
    loading: isLoading,
    error,
  };
}

// Segurança ISP — atualiza a cada 24h
export function useSeguranca() {
  const { data, error, isLoading } = useSWR("/api/seguranca", fetcher, {
    refreshInterval: 86_400_000,
    fallbackData: { zonas: mockSeguranca, fonte: "mock" },
  });
  return {
    dados: data?.zonas ?? mockSeguranca,
    municipio: data,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

// Praias INEA — atualiza a cada 6h
export function usePraias() {
  const { data, error, isLoading } = useSWR("/api/praias", fetcher, {
    refreshInterval: 21_600_000,
    fallbackData: { praias: mockPraias, fonte: "mock" },
  });
  return {
    praias: data?.praias ?? mockPraias,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

// Qualidade do ar — atualiza a cada 1h
export function useQualidadeAr() {
  const { data, error, isLoading } = useSWR("/api/qualidade-ar", fetcher, {
    refreshInterval: 3_600_000,
    fallbackData: { qualidade: mockQualidadeAr, fonte: "mock" },
  });
  return {
    qualidade: data?.qualidade ?? mockQualidadeAr,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

// Notícias RSS — atualiza a cada 30 min
export function useNoticias() {
  const { data, error, isLoading } = useSWR("/api/noticias", fetcher, {
    refreshInterval: 1_800_000,
    fallbackData: { noticias: mockNoticias, fonte: "mock" },
  });
  return {
    noticias: data?.noticias ?? mockNoticias,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

// Mock hooks (dados que ainda não têm API real integrada)
export function useTransito() {
  const { data, error, isLoading } = useSWR("/api/transito", fetcher, {
    refreshInterval: 120_000,
    fallbackData: { alertas: mockTransito, operacoesImpactandoVias: [], fonte: "mock" },
  });

  return {
    alertas: data?.alertas ?? mockTransito,
    operacoesImpactandoVias: data?.operacoesImpactandoVias ?? [],
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}
export function useEmergencia() {
  return { servicos: mockEmergencia, loading: false };
}

export function useMonitoramento() {
  const { data, error, isLoading } = useSWR("/api/monitoramento", fetcher, {
    refreshInterval: 300_000,
    fallbackData: {
      resumo: buildResumoMonitoramento(),
      servicos: servicosMonitoramento,
      indicadoresMovimento,
      operacoes: operacoesUrbanas,
      pontosMapa: pontosServicoMapa,
      fonte: "mock",
    },
  });

  return {
    resumo: data?.resumo ?? buildResumoMonitoramento(),
    servicos: data?.servicos ?? servicosMonitoramento,
    indicadoresMovimento: data?.indicadoresMovimento ?? indicadoresMovimento,
    operacoes: data?.operacoes ?? operacoesUrbanas,
    pontosMapa: data?.pontosMapa ?? pontosServicoMapa,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

export function useCrimeMap() {
  const { data, error, isLoading } = useSWR("/api/crime", fetcher, {
    refreshInterval: 600_000,
    fallbackData: { data: crimeMapPoints, total: crimeMapPoints.length, fonte: "mock" },
  });

  return {
    crimes: data?.data ?? crimeMapPoints,
    total: data?.total ?? crimeMapPoints.length,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

export function useDashboardSummary() {
  const { data, error, isLoading } = useSWR("/api/dashboard/summary", fetcher, {
    refreshInterval: 300_000,
    fallbackData: {
      data: buildResumoMonitoramento(),
      eventos: { total: eventosRio.length, proximas24h: 0, criticos: 0, destaques: [] },
      bairrosCriticos: [],
    },
  });

  return {
    resumo: data?.data ?? buildResumoMonitoramento(),
    eventos: data?.eventos ?? { total: 0, proximas24h: 0, criticos: 0, destaques: [] },
    bairrosCriticos: data?.bairrosCriticos ?? [],
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

export function useOperacoesUrbanas() {
  const { data, error, isLoading } = useSWR("/api/operacoes", fetcher, {
    refreshInterval: 300_000,
    fallbackData: { operacoes: operacoesUrbanas, ativas: operacoesUrbanas.filter((op) => op.ativa).length, fonte: "mock" },
  });

  return {
    operacoes: data?.operacoes ?? operacoesUrbanas,
    ativas: data?.ativas ?? operacoesUrbanas.filter((op) => op.ativa).length,
    fonte: data?.fonte,
    loading: isLoading,
    error,
  };
}

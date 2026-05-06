"use client";

import { useEffect, useSyncExternalStore } from "react";
import type {
  CameraAoVivo,
  CrimeMapPoint,
  EventoRio,
  ImpactoBairro,
  MapaRioMode,
  OperacaoPolicial,
  PontoServicoMapa,
} from "@/types";

interface MapaRioProps {
  cameras?: CameraAoVivo[];
  crimes?: CrimeMapPoint[];
  events?: EventoRio[];
  servicePoints?: PontoServicoMapa[];
  operacoes?: OperacaoPolicial[];
  impacto?: ImpactoBairro[];
  mode?: MapaRioMode;
  containerId?: string;
}

// Centróides aproximados dos bairros usados no impacto. Reaproveita as
// coordenadas dos hotspots/pontos de serviço já modelados no projeto.
const NEIGHBORHOOD_CENTROIDS: Record<string, [number, number]> = {
  Centro: [-22.9035, -43.2096],
  Tijuca: [-22.9243, -43.2336],
  Madureira: [-22.8739, -43.3398],
  Copacabana: [-22.9711, -43.1822],
  "Barra da Tijuca": [-23.0046, -43.3659],
  Lapa: [-22.9139, -43.1823],
  "Cidade Nova": [-22.9114, -43.1981],
  Saúde: [-22.8978, -43.1849],
  Ipanema: [-22.9861, -43.2043],
  Botafogo: [-22.9516, -43.1833],
  Flamengo: [-22.9255, -43.1708],
  Leblon: [-22.9858, -43.2238],
};

const EVENT_EMOJI: Record<string, string> = {
  funk: "🎶",
  rock: "🎸",
  samba: "🥁",
  bloco: "🎭",
  carnaval: "🎊",
  festival: "🎪",
  show: "🎤",
  clube: "🪩",
};

function impactColor(level: ImpactoBairro["riskLevel"]): string {
  if (level === "critico") return "#991B1B";
  if (level === "alto") return "#C2410C";
  if (level === "medio") return "#CA8A04";
  return "#15803D";
}

export default function MapaRio({
  cameras = [],
  crimes = [],
  events = [],
  servicePoints = [],
  operacoes = [],
  impacto = [],
  mode = "full",
  containerId = "mapa-rio",
}: MapaRioProps) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );


  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 rounded-2xl">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#00A878] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm text-slate-500">Carregando mapa...</p>
        </div>
      </div>
    );
  }

  return (
    <MapaLeaflet
      cameras={cameras}
      crimes={crimes}
      events={events}
      servicePoints={servicePoints}
      operacoes={operacoes}
      impacto={impacto}
      mode={mode}
      containerId={containerId}
    />
  );
}

function MapaLeaflet({
  cameras,
  crimes,
  events,
  servicePoints,
  operacoes,
  impacto,
  mode,
  containerId,
}: MapaRioProps) {
  useEffect(() => {
    const camerasData = cameras ?? [];
    const crimesData = crimes ?? [];
    const eventsData = events ?? [];
    const servicePointsData = servicePoints ?? [];
    const operacoesData = operacoes ?? [];
    const impactoData = impacto ?? [];
    const id = containerId ?? "mapa-rio";

    Promise.all([
      import("leaflet"),
      import("leaflet/dist/leaflet.css" as string),
    ]).then(([L]) => {
      const container = document.getElementById(id);
      if (!container || (container as HTMLElement & { _leaflet_id?: number })._leaflet_id) return;

      const map = L.map(id, {
        center: [-22.9068, -43.1729],
        zoom: 12,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      const showBaseLayers = mode === "full";
      const showCrimes = mode === "full";
      const showServicePoints = mode === "full";
      const showCameras = mode === "full" || mode === "events-only";
      const showEvents = mode === "full" || mode === "events-only" || mode === "risk-heatmap";
      const showOperacoes = mode === "full";
      const showHeatmap = mode === "risk-heatmap";

      if (showBaseLayers) {
        const praias = [
          { nome: "Copacabana", lat: -22.9711, lng: -43.1826, status: "propria" },
          { nome: "Ipanema", lat: -22.9838, lng: -43.1986, status: "propria" },
          { nome: "Leblon", lat: -22.9858, lng: -43.2238, status: "propria" },
          { nome: "Barra da Tijuca", lat: -23.0118, lng: -43.3469, status: "propria" },
          { nome: "Flamengo", lat: -22.9255, lng: -43.1708, status: "impropria" },
          { nome: "Botafogo", lat: -22.9516, lng: -43.1833, status: "impropria" },
        ];

        praias.forEach(({ nome, lat, lng, status }) => {
          const cor = status === "propria" ? "#16A34A" : "#DC2626";
          const icon = L.divIcon({
            className: "",
            html: `<div style="background:${cor};width:10px;height:10px;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.4)"></div>`,
            iconSize: [10, 10],
            iconAnchor: [5, 5],
          });
          L.marker([lat, lng], { icon })
            .addTo(map)
            .bindPopup(`<b>🏖️ ${nome}</b><br>Água: ${status === "propria" ? "✅ Própria" : "❌ Imprópria"}`);
        });

        const transportes = [
          { nome: "Metrô Botafogo", lat: -22.9520, lng: -43.1848, tipo: "metro" },
          { nome: "Metrô Ipanema/General Osório", lat: -22.9867, lng: -43.1995, tipo: "metro" },
          { nome: "Metrô Jardim Oceânico", lat: -23.0043, lng: -43.3083, tipo: "metro" },
          { nome: "VLT Praça Mauá", lat: -22.8972, lng: -43.1714, tipo: "vlt" },
          { nome: "Barcas — Praça XV", lat: -22.9012, lng: -43.1701, tipo: "barcas" },
        ];

        transportes.forEach(({ nome, lat, lng, tipo }) => {
          const emojis: Record<string, string> = { metro: "🚇", vlt: "🚃", barcas: "⛴️" };
          const icon = L.divIcon({
            className: "",
            html: `<div style="background:white;width:24px;height:24px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 6px rgba(0,0,0,0.2)">${emojis[tipo] ?? "🚉"}</div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          });
          L.marker([lat, lng], { icon }).addTo(map).bindPopup(`<b>${emojis[tipo]} ${nome}</b>`);
        });

        const cristoIcon = L.divIcon({
          className: "",
          html: `<div style="background:#0A3D3D;color:white;padding:4px 8px;border-radius:8px;font-size:11px;font-weight:bold;box-shadow:0 2px 6px rgba(0,0,0,0.3)">✝ Cristo</div>`,
          iconSize: [70, 28],
          iconAnchor: [35, 14],
        });
        L.marker([-22.9519, -43.2105], { icon: cristoIcon }).addTo(map).bindPopup("<b>✝️ Cristo Redentor</b><br>Corcovado — 709m");
      }

      if (showHeatmap) {
        const maxScore = impactoData.reduce((acc, item) => Math.max(acc, item.riskScore), 0) || 1;
        impactoData.forEach((bairro) => {
          const center = NEIGHBORHOOD_CENTROIDS[bairro.neighborhood];
          if (!center) return;
          const cor = impactColor(bairro.riskLevel);
          const radius = 350 + (bairro.riskScore / maxScore) * 1300;
          L.circle(center, {
            radius,
            color: cor,
            weight: 1.5,
            fillColor: cor,
            fillOpacity: 0.25,
          })
            .addTo(map)
            .bindPopup(
              `<b>${bairro.neighborhood}</b><br>Risco: <b>${bairro.riskLevel.toUpperCase()}</b> (${bairro.riskScore})<br>Eventos ativos: ${bairro.activeEvents}<br>Crimes: ${bairro.crimeCount} · Tráfego pesado: ${bairro.heavyTrafficCount}`
            );
        });
      }

      if (showCrimes) {
        crimesData.forEach((crime) => {
          const cor =
            crime.risk === "critico"
              ? "#DC2626"
              : crime.risk === "alto"
                ? "#F97316"
                : crime.risk === "medio"
                  ? "#EAB308"
                  : "#22C55E";

          const icon = L.divIcon({
            className: "",
            html: `<div style="background:${cor};width:14px;height:14px;border-radius:999px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.35)"></div>`,
            iconSize: [14, 14],
            iconAnchor: [7, 7],
          });

          L.marker([crime.lat, crime.lng], { icon })
            .addTo(map)
            .bindPopup(`<b>⚠️ ${crime.type}</b><br>${crime.neighborhood}<br>${crime.source}`);
        });
      }

      if (showServicePoints) {
        servicePointsData.forEach((point) => {
          const icon = L.divIcon({
            className: "",
            html: `<div style="background:white;width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 2px 8px rgba(0,0,0,0.25)">${point.emoji}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          });

          L.marker([point.lat, point.lng], { icon })
            .addTo(map)
            .bindPopup(`<b>${point.emoji} ${point.nome}</b><br>${point.descricao}`);
        });
      }

      if (showCameras) {
        camerasData.forEach((camera) => {
          const icon = L.divIcon({
            className: "",
            html: `<div style="background:#0F172A;color:white;width:28px;height:28px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,0.3)">📷</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          });

          L.marker([camera.lat, camera.lng], { icon })
            .addTo(map)
            .bindPopup(
              `<b>📷 ${camera.nome}</b><br>${camera.bairro} · ${camera.origem}<br><a href="${camera.url}" target="_blank" rel="noopener noreferrer">Abrir câmera</a>`
            );
        });
      }

      if (showEvents) {
        eventsData.forEach((event) => {
          const cor =
            event.expectedImpact === "critico"
              ? "#991B1B"
              : event.expectedImpact === "alto"
                ? "#C2410C"
                : event.expectedImpact === "medio"
                  ? "#A16207"
                  : "#166534";

          const icon = L.divIcon({
            className: "",
            html: `<div style="background:${cor};color:white;padding:3px 8px;border-radius:999px;font-size:12px;font-weight:bold;box-shadow:0 2px 8px rgba(0,0,0,0.3)">${EVENT_EMOJI[event.type] ?? "📍"}</div>`,
            iconSize: [32, 24],
            iconAnchor: [16, 12],
          });

          L.marker([event.latitude, event.longitude], { icon })
            .addTo(map)
            .bindPopup(
              `<b>${EVENT_EMOJI[event.type] ?? "📍"} ${event.name}</b><br>${event.neighborhood}<br>Público estimado: ${event.estimatedAttendance.toLocaleString("pt-BR")}`
            );
        });
      }

      if (showOperacoes) {
        operacoesData.filter((operacao) => operacao.ativa).forEach((operacao, index) => {
          const bases = [
            [-22.8739, -43.3398],
            [-22.8441, -43.2924],
            [-22.9139, -43.1823],
          ] as const;
          const [lat, lng] = bases[index % bases.length];

          const icon = L.divIcon({
            className: "",
            html: `<div style="background:#7F1D1D;color:white;padding:3px 7px;border-radius:999px;font-size:11px;font-weight:bold;box-shadow:0 2px 6px rgba(0,0,0,0.3)">🚨</div>`,
            iconSize: [28, 22],
            iconAnchor: [14, 11],
          });

          L.marker([lat, lng], { icon })
            .addTo(map)
            .bindPopup(`<b>🚨 ${operacao.regiao}</b><br>${operacao.tipo}`);
        });
      }
    });

    return () => {
      const container = document.getElementById(containerId ?? "mapa-rio") as
        | (HTMLElement & { _leaflet_id?: number })
        | null;
      if (container && container._leaflet_id) {
        container._leaflet_id = undefined;
        container.innerHTML = "";
      }
    };
  }, [cameras, crimes, events, operacoes, servicePoints, impacto, mode, containerId]);

  return <div id={containerId ?? "mapa-rio"} className="w-full h-full rounded-2xl" />;
}

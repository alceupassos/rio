import { crimeMapPoints } from "@/lib/urban-services";
import type { EventoRio, ImpactoBairro, NivelRisco } from "@/types";

function calcularNivel(score: number): NivelRisco {
  if (score >= 12) return "critico";
  if (score >= 7) return "alto";
  if (score >= 3) return "medio";
  return "baixo";
}

export function buildImpactoBairrosFromEvents(eventos: EventoRio[]): ImpactoBairro[] {
  const bairros = new Map<string, ImpactoBairro>();

  const garantir = (neighborhood: string) => {
    if (!neighborhood) return null;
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
    if (!bairro) return;
    bairro.crimeCount += crime.risk === "critico" ? 3 : crime.risk === "alto" ? 2 : 1;
  });

  eventos.forEach((event) => {
    const bairro = garantir(event.neighborhood);
    if (!bairro) return;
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
        riskLevel: calcularNivel(score),
      };
    })
    .sort((a, b) => b.riskScore - a.riskScore);
}

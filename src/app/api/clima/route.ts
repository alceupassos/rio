import { NextResponse } from "next/server";

const RIO_LAT = -22.9068;
const RIO_LON = -43.1729;
const OW_KEY = process.env.OPENWEATHER_API_KEY;

export const revalidate = 900; // 15 min

export async function GET() {
  try {
    if (!OW_KEY) throw new Error("OPENWEATHER_API_KEY não configurada");

    const [currentRes, forecastRes] = await Promise.all([
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${RIO_LAT}&lon=${RIO_LON}&appid=${OW_KEY}&units=metric&lang=pt_br`,
        { next: { revalidate: 900 } }
      ),
      fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${RIO_LAT}&lon=${RIO_LON}&appid=${OW_KEY}&units=metric&lang=pt_br&cnt=40`,
        { next: { revalidate: 900 } }
      ),
    ]);

    if (!currentRes.ok) throw new Error(`OpenWeather erro: ${currentRes.status}`);

    const current = await currentRes.json();
    const forecast = await forecastRes.json();

    // Agrupar previsão por dia (pegar noon de cada dia)
    const diasMap = new Map<string, typeof forecast.list[0]>();
    for (const item of forecast.list as { dt_txt: string }[]) {
      const dia = item.dt_txt.split(" ")[0];
      if (!diasMap.has(dia) || item.dt_txt.includes("12:00:00")) {
        diasMap.set(dia, item);
      }
    }

    const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const previsao = Array.from(diasMap.values())
      .slice(0, 7)
      .map((item: { dt: number; main: { temp_min: number; temp_max: number }; weather: { description: string }[]; pop: number; uvi?: number }) => {
        const d = new Date(item.dt * 1000);
        return {
          data: d.toISOString().split("T")[0],
          diaSemana: diasSemana[d.getDay()],
          tempMin: Math.round(item.main.temp_min),
          tempMax: Math.round(item.main.temp_max),
          condicao: item.weather[0].description,
          precipitacaoChance: Math.round((item.pop ?? 0) * 100),
          indiceUV: item.uvi ?? 8,
        };
      });

    const clima = {
      temperatura: Math.round(current.main.temp),
      sensacaoTermica: Math.round(current.main.feels_like),
      humidade: current.main.humidity,
      pressao: current.main.pressure,
      velocidadeVento: Math.round(current.wind.speed * 3.6), // m/s -> km/h
      direcaoVento: grauParaDirecao(current.wind.deg),
      precipitacao: current.rain?.["1h"] ?? 0,
      indiceUV: 8, // requer endpoint separado One Call
      condicao: capitalize(current.weather[0].description),
      icone: current.weather[0].icon,
      atualizadoEm: new Date().toISOString(),
    };

    return NextResponse.json({ clima, previsao, fonte: "OpenWeatherMap" });
  } catch (err) {
    console.error("[/api/clima]", err);
    return NextResponse.json({ erro: String(err), fonte: "mock" }, { status: 200 });
  }
}

function grauParaDirecao(grau: number) {
  const dirs = ["N", "NE", "L", "SE", "S", "SO", "O", "NO"];
  return dirs[Math.round(grau / 45) % 8];
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

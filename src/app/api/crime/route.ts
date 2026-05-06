import { NextResponse } from "next/server";
import { crimeMapPoints } from "@/lib/urban-services";

export const revalidate = 600;

export async function GET() {
  return NextResponse.json({
    data: crimeMapPoints,
    total: crimeMapPoints.length,
    fonte: "Catálogo curado — ISP Visualização, ISPDados, CIVITAS e Rede de Observatórios",
  });
}

import { NextResponse } from "next/server";
import { camerasAoVivo } from "@/lib/urban-services";

export const revalidate = 600;

export async function GET() {
  return NextResponse.json({
    cameras: camerasAoVivo,
    total: camerasAoVivo.length,
    fonte: "CET-Rio / COR-Rio / agregadores de webcams",
  });
}

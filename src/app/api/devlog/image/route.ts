import { NextRequest, NextResponse } from "next/server";
import { canWriteFromHere, saveImage } from "@/lib/devlog";

export async function POST(request: NextRequest) {
  if (!(await canWriteFromHere())) return new NextResponse(null, { status: 404 });
  const url = saveImage(request.headers.get("content-type") ?? "", Buffer.from(await request.arrayBuffer()));
  return url ? NextResponse.json({ url }) : new NextResponse(null, { status: 400 });
}

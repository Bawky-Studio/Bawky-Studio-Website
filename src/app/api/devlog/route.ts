import { NextRequest, NextResponse } from "next/server";
import { canWriteFromHere, deletePost, getPost, readFields, savePost } from "@/lib/devlog";

export async function POST(request: NextRequest) {
  if (!(await canWriteFromHere())) return new NextResponse(null, { status: 404 });
  const input = await request.json();
  const fields = readFields(input);
  if (!fields || (input.slug && !getPost(String(input.slug)))) return new NextResponse(null, { status: 400 });
  return NextResponse.json({ slug: savePost(fields, input.slug ? String(input.slug) : undefined) });
}

export async function DELETE(request: NextRequest) {
  if (!(await canWriteFromHere())) return new NextResponse(null, { status: 404 });
  const { slug } = await request.json();
  if (!getPost(String(slug))) return new NextResponse(null, { status: 400 });
  deletePost(String(slug));
  return NextResponse.json({});
}

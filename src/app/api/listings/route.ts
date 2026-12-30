import { saveListing } from "@/lib/forms";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Send the form again." }, { status: 400 });
  }
  const result = await saveListing(body);
  if (!result.ok) return Response.json(result, { status: 400 });
  return Response.json({ ok: true });
}

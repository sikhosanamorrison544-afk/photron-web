import { NextResponse } from "next/server";

const MAX_LEN = 4000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body)
  ) {
    return NextResponse.json(
      { ok: false, error: "Invalid payload." },
      { status: 400 },
    );
  }

  const { name, phone, message } = body as Record<string, unknown>;
  const nameStr = typeof name === "string" ? name.trim() : "";
  const phoneStr = typeof phone === "string" ? phone.trim() : "";
  const messageStr = typeof message === "string" ? message.trim() : "";

  if (!nameStr || nameStr.length > 200) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid name." },
      { status: 400 },
    );
  }
  if (!phoneStr || phoneStr.length > 40) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid phone number." },
      { status: 400 },
    );
  }
  if (!messageStr || messageStr.length > MAX_LEN) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message." },
      { status: 400 },
    );
  }

  // Log server-side for operators (Render logs); replace with email/webhook if needed.
  console.info("[contact]", {
    name: nameStr,
    phone: phoneStr,
    messageLength: messageStr.length,
    at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}

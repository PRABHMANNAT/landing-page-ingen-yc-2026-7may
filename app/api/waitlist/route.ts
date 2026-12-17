import { reserve } from "./store";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TO_EMAIL = process.env.WAITLIST_TO_EMAIL || "adidogra07@gmail.com";
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "iNGEN Waitlist <onboarding@resend.dev>";

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "10minutemail.com",
  "guerrillamail.com",
  "tempmail.com",
  "temp-mail.org",
  "throwawaymail.com",
  "yopmail.com",
  "trashmail.com",
  "getnada.com",
  "fakeinbox.com",
  "sharklasers.com",
  "dispostable.com",
  "maildrop.cc",
  "mintemail.com",
  "mohmal.com",
  "spambox.us",
  "tempinbox.com",
  "tempr.email",
  "throwaway.email",
]);

const EMAIL_RE =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,24}$/;

function validateEmail(raw: string): {
  ok: boolean;
  reason?: string;
  email?: string;
} {
  const email = (raw || "").trim().toLowerCase();
  if (!email) return { ok: false, reason: "Email is required." };
  if (email.length > 254) return { ok: false, reason: "Email is too long." };
  if (!EMAIL_RE.test(email))
    return { ok: false, reason: "Please enter a valid email address." };
  const domain = email.split("@")[1];
  if (
    !domain ||
    domain.includes("..") ||
    domain.startsWith("-") ||
    domain.endsWith("-")
  )
    return { ok: false, reason: "Please enter a valid email address." };
  if (DISPOSABLE_DOMAINS.has(domain))
    return { ok: false, reason: "Disposable email addresses aren't allowed." };
  return { ok: true, email };
}

async function fetchGoogleUserInfo(
  accessToken: string,
): Promise<{ email: string; email_verified: boolean; name?: string } | null> {
  try {
    const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      email?: string;
      email_verified?: boolean;
      name?: string;
    };
    if (!data.email) return null;
    return {
      email: data.email,
      email_verified: !!data.email_verified,
      name: data.name,
    };
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  const form = req.headers
    .get("content-type")
    ?.includes("application/x-www-form-urlencoded");
  function respond(
    status: number,
    error?: string,
    entry?: { position: number; duplicate: boolean } | null,
  ) {
    if (form) {
      const note =
        error ||
        (entry?.duplicate
          ? "This email is already on the list."
          : "You’re on the list.") +
          (entry ? " Position #" + entry.position : "");
      return new NextResponse(
        '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Early access — iNGEN</title><main><h1>iNGEN</h1><p>' +
          note +
          '</p><a href="/signup">Back to early access</a></main></html>',
        {
          status,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
          },
        },
      );
    }
    return NextResponse.json(
      { ok: status === 200, error, ...entry },
      { status },
    );
  }
  let email: string;
  try {
    const body = form
      ? Object.fromEntries(await req.formData())
      : await req.json();
    if (body?.type === "google") {
      if (typeof body.access_token !== "string")
        return respond(400, "Missing Google access token.");
      const info = await fetchGoogleUserInfo(body.access_token);
      if (!info?.email_verified)
        return respond(
          400,
          "Couldn’t verify Google sign-in. Try using your email.",
        );
      body.email = info.email;
    }
    const checked = validateEmail(
      typeof body?.email === "string" ? body.email : "",
    );
    if (!checked.email) return respond(400, checked.reason);
    email = checked.email;
  } catch {
    return respond(400, "Please enter a valid email address.");
  }
  const unavailable =
    "We couldn’t save your request. Try again or email contact@ingenworkspace.com.";
  let entry;
  try {
    entry = await reserve(email);
  } catch {
    return respond(503, unavailable);
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (entry?.duplicate) return respond(200, undefined, entry);
  if (!apiKey)
    return entry ? respond(200, undefined, entry) : respond(503, unavailable);
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: "iNGEN early access request",
      text: "New waitlist signup: " + email,
    });
    if (error) throw new Error("Delivery failed");
  } catch {
    // A durable reservation still succeeds if the optional notification fails.
    if (!entry) return respond(502, unavailable);
    console.warn("Waitlist saved. Notification failed.");
  }
  return respond(200, undefined, entry);
}

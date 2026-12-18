"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import SignupWelcome from "./SignupWelcome";
import { Track } from "../ToolMarquee";
import Logo from "@/components/Logo";
import PolicyLinks from "@/components/PolicyLinks";
import RotatingEarth from "@/components/ui/RotatingEarth";

type Mode = "login" | "waitlist";

const DISPOSABLE_EMAIL_DOMAINS = new Set([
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

const EMAIL_REGEX =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,24}$/;

function validateEmail(raw: string): { ok: boolean; reason?: string } {
  const email = raw.trim().toLowerCase();
  if (!email) return { ok: false, reason: "Please enter your email address." };
  if (email.length > 254) return { ok: false, reason: "Email is too long." };
  if (!EMAIL_REGEX.test(email))
    return { ok: false, reason: "Please enter a valid email address." };
  const domain = email.split("@")[1];
  if (
    !domain ||
    domain.includes("..") ||
    domain.startsWith("-") ||
    domain.endsWith("-")
  )
    return { ok: false, reason: "Please enter a valid email address." };
  if (DISPOSABLE_EMAIL_DOMAINS.has(domain))
    return { ok: false, reason: "Disposable email addresses aren't allowed." };
  return { ok: true };
}

type Chip = {
  label: string;
  cls: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
};

const chips: Chip[] = [
  { label: "Role brief", cls: "chip-mint", top: "10%", left: "4%" },
  { label: "Interview pack", cls: "chip-amber", top: "16%", right: "4%" },
  { label: "Proof profile", cls: "chip-lavender", bottom: "18%", right: "4%" },
  { label: "Learning roadmap", cls: "chip-yellow", bottom: "8%", left: "4%" },
];

function AuthGlobe() {
  return (
    <div
      className="relative mx-auto"
      style={{ width: "clamp(240px, 26vw, 320px)", aspectRatio: "1 / 1" }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/70 via-transparent to-black/10 blur-2xl" />
      <div className="absolute inset-0 grayscale">
        <RotatingEarth tone="dark" />
      </div>
      {chips.map((c) => (
        <div
          key={c.label}
          className={`chip ${c.cls} absolute whitespace-nowrap shadow-sm z-10 !text-[10px] !px-2 !py-[3px] !gap-1.5`}
          style={{ top: c.top, bottom: c.bottom, left: c.left, right: c.right }}
        >
          <span>{c.label}</span>
          <span className="opacity-50">×</span>
        </div>
      ))}
    </div>
  );
}

function IntegrationsMarquee() {
  return (
    <div className="mini-track">
      <p>Integrations coming soon</p>
      <Track />
    </div>
  );
}

function WaitlistPanel() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "added" | "duplicate"
  >("idle");
  const [error, setError] = useState("");
  async function join(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    const result = validateEmail(email);
    if (!result.ok) {
      setError(result.reason || "Check your email address.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "email", email }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || "We couldn’t add you. Try again shortly.");
        setStatus("idle");
        return;
      }
      setStatus(data.duplicate ? "duplicate" : "added");
    } catch {
      setError(
        "We couldn’t confirm your signup. Check your connection and try again.",
      );
      setStatus("idle");
    }
  }
  if (status === "added" || status === "duplicate")
    return (
      <div className="signup-confirm" role="status">
        <h1>
          {status === "duplicate"
            ? "You’re already on the waitlist."
            : "You’re on the waitlist."}
        </h1>
        <p className="signup-intro">
          We’ll email you when your workspace is ready.
        </p>
        <div className="signup-ticket">
          <span>Waitlist</span>
          <strong>
            {Array.from("#1578", (char, i) => (
              <span key={i}>{char}</span>
            ))}
          </strong>
        </div>
        <Link href="/">Return home →</Link>
      </div>
    );
  return (
    <>
      <h1>Join the waitlist</h1>
      <p className="signup-intro">
        Enter your email for early access. We’ll send an invitation when your
        workspace is ready.
      </p>
      <form action="/api/waitlist" method="post" onSubmit={join}>
        <label htmlFor="waitlist-email">Email address</label>
        <div className="signup-email">
          <Mail size={20} aria-hidden />
          <input
            name="email"
            id="waitlist-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={254}
            readOnly={status === "sending"}
            onChange={() => setError("")}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "signup-error" : undefined}
          />
        </div>
        {error && (
          <p role="alert" id="signup-error">
            {error}
          </p>
        )}
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Joining…" : "Continue with Email"}
          <ArrowRight size={20} aria-hidden />
        </button>
        <p>
          By continuing, you agree to our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </form>
    </>
  );
}
export default function AuthShell({ mode }: { mode: Mode }) {
  if (mode === "waitlist")
    return (
      <SignupWelcome>
        <WaitlistPanel />
      </SignupWelcome>
    );

  const leftHeadline = "Welcome back to iNGEN";
  const leftSubhead = "Access for invited iNGEN users";
  const rightHeadline = "Access your workspace";

  return (
    <main className="auth-page relative min-h-screen w-full bg-brand-bg flex items-center justify-center px-3 sm:px-4 pt-16 sm:pt-6 pb-4 sm:pb-6">
      <Link
        href="/"
        aria-label="Go back to home"
        title="Go back to home"
        className="group absolute top-4 left-4 sm:top-5 sm:left-5 z-30 inline-flex items-center h-10 rounded-full border border-black/[0.08] bg-white/85 text-brand-ink shadow-[0_2px_8px_-2px_rgba(0,0,0,0.08)] backdrop-blur-md pl-[11px] pr-[11px] hover:pr-4 transition-all duration-300 ease-out hover:bg-white hover:shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-x-[2px]"
        >
          <path
            d="M15 6l-6 6 6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="overflow-hidden whitespace-nowrap text-[13px] font-medium max-w-0 opacity-0 group-hover:max-w-[80px] group-hover:opacity-100 group-hover:ml-1.5 transition-[max-width,opacity,margin] duration-300 ease-out">
          Go back
        </span>
      </Link>

      <div className="w-full max-w-[880px] grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
        {/* LEFT: Welcome card */}
        <div className="order-2 lg:order-1 relative rounded-2xl border border-black/[0.06] bg-[#f1eef1] px-5 py-5 sm:px-6 sm:py-6 lg:px-7 lg:py-7 flex flex-col shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08),0_2px_6px_-2px_rgba(0,0,0,0.04)]">
          {/* Inner-edge seam shadow on the right (desktop only) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-3 right-0 w-3 hidden lg:block"
            style={{
              background:
                "linear-gradient(to left, rgba(0,0,0,0.05), rgba(0,0,0,0))",
              borderTopRightRadius: "1rem",
              borderBottomRightRadius: "1rem",
            }}
          />
          <div className="text-center">
            <h1
              className="font-display leading-[1.15] text-brand-ink"
              style={{ fontSize: "clamp(20px, 2.2vw, 24px)" }}
            >
              {leftHeadline}
            </h1>
            <p
              className="mt-1.5 text-brand-ink/70 leading-snug"
              style={{ fontSize: "clamp(12px, 1.05vw, 13px)" }}
            >
              {leftSubhead}
            </p>
          </div>

          <div className="flex-1 flex items-center justify-center mt-2 sm:mt-3 mb-7 sm:mb-9">
            <AuthGlobe />
          </div>

          <IntegrationsMarquee />
        </div>

        {/* RIGHT: Auth panel */}
        <div className="order-1 lg:order-2 relative rounded-2xl border border-black/[0.06] bg-white px-5 py-5 sm:px-6 sm:py-6 lg:px-9 lg:py-7 flex flex-col shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08),0_2px_6px_-2px_rgba(0,0,0,0.04)]">
          {/* Inner-edge seam shadow on the left (desktop only) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-3 left-0 w-3 hidden lg:block"
            style={{
              background:
                "linear-gradient(to right, rgba(0,0,0,0.05), rgba(0,0,0,0))",
              borderTopLeftRadius: "1rem",
              borderBottomLeftRadius: "1rem",
            }}
          />
          <div className="flex justify-center">
            <Link href="/" aria-label="iNGEN home" className="inline-flex">
              <Logo />
            </Link>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <h2
              className="text-center font-display leading-tight text-brand-ink mt-3 mb-5"
              style={{ fontSize: "clamp(18px, 1.9vw, 22px)" }}
            >
              {rightHeadline}
            </h2>

            <div className="mx-auto w-full max-w-[380px] flex flex-col gap-2.5">
              <p className="text-center text-sm leading-relaxed text-brand-ink/75">
                Use the workspace link in your invitation email. If you need
                help finding it, contact support.
              </p>
              <Link href="/resources/help" className="btn-outline mx-auto mt-2">
                Get access help
              </Link>

              <div className="mt-4 text-center text-[13px] text-brand-ink/70">
                New to iNGEN?{" "}
                <Link
                  href="/signup"
                  className="font-medium text-brand-purple hover:underline"
                >
                  Join early access
                </Link>
              </div>
            </div>
          </div>
          <PolicyLinks className="mt-6 justify-center text-brand-ink/75" />
        </div>
      </div>
    </main>
  );
}

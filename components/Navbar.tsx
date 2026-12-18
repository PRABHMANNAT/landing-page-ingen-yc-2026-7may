"use client";
import { useRef, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAudience } from "./AudienceContext";
import Logo from "./Logo";

const links = [
  ["Features", "/features"],
  ["Pricing", "/pricing"],
];
export default function Navbar() {
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = header.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let last = scrollY,
      down = 0;
    function update() {
      const y = Math.max(0, scrollY);
      down = y > last ? down + y - last : 0;
      node.classList.toggle("scrolled", y > 24);
      node.classList.toggle(
        "hidden-nav",
        path !== "/pricing" &&
          down > 200 &&
          !reduced.matches &&
          !node.matches(":focus-within") &&
          !sheet.current?.open,
      );
      last = y;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);
  const { audience, setAudience } = useAudience();
  const switcher = (
    <div className="audience" role="group" aria-label="Audience">
      {(["recruiter", "student"] as const).map((a) => (
        <button
          key={a}
          aria-pressed={audience === a}
          onClick={() => {
            setAudience(a);
            sheet.current?.close();
          }}
        >
          {a === "student" ? "For Students" : "For Recruiters"}
        </button>
      ))}
    </div>
  );
  const sheet = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const wide = matchMedia("(min-width: 901px)");
    const close = () => sheet.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  const items = links.map(([name, url]) => (
    <a
      key={url}
      href={
        url === "/features" && audience === "student"
          ? "/features?view=student"
          : url
      }
      aria-current={path === url ? "page" : undefined}
    >
      {name}
    </a>
  ));
  return (
    <header
      ref={header}
      className={
        "mast " +
        (["/", "/students", "/features", "/pricing"].includes(path)
          ? "dark"
          : "")
      }
    >
      <div className="wrap bar">
        <a href="/" className="logo" aria-label="iNGEN home">
          <Logo />
        </a>
        <nav className="site-sections" aria-label="Main">
          {items}
        </nav>
        {switcher}
        <div className="actions">
          <a className="book" href="/signup">
            Book a demo
          </a>
          <a className="btn primary" href="/signup">
            Join early access
          </a>
          <button
            className="menu"
            aria-label="Open menu"
            aria-controls="mobile"
            aria-expanded={open}
            onClick={() => {
              sheet.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog
        id="mobile"
        ref={sheet}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const el = e.currentTarget.querySelectorAll<HTMLElement>("button,a");
          const first = el[0],
            last = el[el.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <button aria-label="Close menu" onClick={() => sheet.current?.close()}>
          <X />
        </button>
        <a className="logo" href="/">
          <Logo />
        </a>
        <nav aria-label="Mobile" onClick={() => sheet.current?.close()}>
          {items}
          <a href="/signup">Book a demo</a>
          <a href="/signup">Join early access</a>
        </nav>
        {switcher}
      </dialog>
      <noscript>
        <nav className="fallback">
          {items}
          <a href="/students">For students</a>
          <a href="/signup">Book a demo</a>
        </nav>
      </noscript>
    </header>
  );
}

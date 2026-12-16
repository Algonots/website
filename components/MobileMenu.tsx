"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { site, type PageKey } from "@/content/site";
import Arrow from "./Arrow";

const LINKS: { key: PageKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: "/" },
  { key: "work", label: "Work", href: "/work" },
  { key: "engagement", label: "Engagement", href: "/engagement" },
  { key: "connect", label: "Connect", href: "/connect" },
];

/** Phone-only menu (shown at 480px and below). */
export default function MobileMenu({ current }: { current: PageKey }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    // Keep the page behind still while the menu is open.
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = before;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ flex: "none" }}>
          <path d="M2 6 H16 M2 12 H16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        {open ? "Close" : "Menu"}
      </button>
      {open && <div className="menu-scrim" aria-hidden="true" onClick={close} />}
      {open && (
        <div id={id} ref={panelRef} className="menu-panel">
          {LINKS.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className="menu-panel__link"
              aria-current={current === l.key ? "page" : undefined}
              onClick={close}
            >
              {l.label}
              <Arrow />
            </Link>
          ))}
          <p className="menu-panel__contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phone.href}>{site.phone.display}</a>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
          </p>
        </div>
      )}
    </>
  );
}

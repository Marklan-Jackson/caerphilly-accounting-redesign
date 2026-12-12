"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, headerActions, headerCta } from "@/data/navigation";
import Logo from "./Logo";
import NavDropdown from "./NavDropdown";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => setOpen(false);

  const linkClass = (href: string) =>
    `block rounded-[6px] px-3 py-2 text-base font-medium transition-colors hover:bg-[var(--accent-soft)] ${focusRing} ${pathname === href
      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
      : "text-[var(--ink)]"
    }`;

  const renderItems = (variant: "desktop" | "mobile") =>
    navItems.map((item) =>
      item.children ? (
        <NavDropdown
          key={item.href}
          item={item}
          pathname={pathname}
          variant={variant}
          onNavigate={closeMenu}
        />
      ) : (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={closeMenu}
            className={linkClass(item.href)}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        </li>
      )
    );

  return (
    <header className="border-b border-[var(--line)] bg-white">

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">{renderItems("desktop")}</ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {headerActions.map((action) => {
            const className = `inline-flex items-center justify-center rounded-[6px] border-2 border-[var(--ink)] px-6 py-2.5 text-sm font-semibold uppercase tracking-widest text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white ${focusRing}`;
            return action.external ? (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {action.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link key={action.label} href={action.href} className={className}>
                {action.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className={`inline-flex size-11 items-center justify-center rounded-[6px] border border-[var(--line)] bg-white text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white lg:hidden ${focusRing}`}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      <div id="mobile-menu" hidden={!open} className="border-t border-[var(--line)] bg-white lg:hidden">
        <nav aria-label="Main mobile" className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <ul className="flex flex-col gap-1">{renderItems("mobile")}</ul>
          <Link
            href={headerCta.href}
            onClick={closeMenu}
            className={`mt-4 inline-flex w-full items-center justify-center rounded-[6px] border-2 border-[var(--ink)] px-4 py-3 text-sm font-semibold uppercase tracking-widest text-[var(--ink)] hover:bg-[var(--accent-soft)] ${focusRing}`}
          >
            Get a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

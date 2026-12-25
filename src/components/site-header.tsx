"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, primaryNav, utilityNav } from "@/lib/site";
import { Logo } from "@/components/logo";
import { ArrowRight, CloseIcon, MenuIcon, PhoneIcon } from "@/components/icons";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="on-dark hidden bg-ink-950 text-paper/70 lg:block">
        <div className="wrap flex h-9 items-center justify-between text-[0.75rem] tracking-[0.01em]">
          <p>Independent advisory to mid-market leaders since {company.founded}</p>
          <div className="flex items-center gap-6">
            {utilityNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-paper ${
                  isActive(pathname, item.href) ? "text-paper" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={company.phoneHref}
              className="flex items-center gap-1.5 transition-colors hover:text-paper"
            >
              <PhoneIcon width={13} height={13} />
              {company.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`relative border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled || open
            ? "border-ink-900/10 bg-paper/95 shadow-[0_8px_30px_-18px_rgba(6,18,28,0.35)] backdrop-blur-md"
            : "border-ink-900/[0.06] bg-paper/90 backdrop-blur-sm"
        }`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {primaryNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[0.9rem] font-medium tracking-[0.005em] transition-colors ${
                    active ? "text-ink-900" : "text-ink-900/70 hover:text-ink-900"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px origin-left bg-copper-600 transition-transform duration-300 ${
                      active ? "w-full scale-x-100" : "w-full scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-primary hidden !min-h-[2.75rem] !px-5 !text-sm sm:inline-flex">
              Get in touch
              <ArrowRight width={16} height={16} />
            </Link>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink-900/15 text-ink-900 transition-colors hover:border-ink-900/40 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <div
          id="mobile-menu"
          hidden={!open}
          className="absolute inset-x-0 top-full max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-ink-900/10 bg-paper shadow-2xl xl:hidden"
        >
          <nav aria-label="Mobile" className="wrap flex flex-col py-6">
            {primaryNav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-ink-900/[0.07] py-4 transition-colors ${
                    active ? "text-copper-700" : "text-ink-900 hover:text-copper-700"
                  }`}
                  style={{ transitionDelay: `${i * 20}ms` }}
                >
                  <span className="display text-[1.7rem] leading-none">{item.label}</span>
                  <ArrowRight className="opacity-50" />
                </Link>
              );
            })}
            <div className="flex items-center justify-between pt-5 text-sm">
              <div className="flex gap-6">
                {utilityNav.map((item) => (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="font-medium text-ink-900/75 hover:text-ink-900">
                    {item.label}
                  </Link>
                ))}
              </div>
              <a href={company.phoneHref} className="font-medium text-ink-900/75 hover:text-ink-900">
                {company.phone}
              </a>
            </div>
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-6 w-full sm:hidden">
              Get in touch
              <ArrowRight />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

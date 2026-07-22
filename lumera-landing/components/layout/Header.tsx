"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import AuthNav from "@/components/layout/AuthNav";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const solid = !isHome || scrolled;

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  const navLinkClass = cn(
    "text-xs tracking-[0.2em] uppercase transition-colors hover:text-gold",
    solid ? "text-black/70" : "text-warm-white/90",
  );

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        solid
          ? "border-b border-black/5 bg-warm-white/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20 md:px-8">
        <Link
          href="/"
          className={cn(
            "font-serif text-xl tracking-[0.15em] transition-colors md:text-2xl",
            solid ? "text-black" : "text-warm-white",
          )}
        >
          {BRAND.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={isHome ? link.href : `/${link.href}`} className={navLinkClass}>
              {link.label}
            </a>
          ))}
          <Link href="/board" className={navLinkClass}>
            게시판
          </Link>
          <AuthNav solid={solid} />
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <AuthNav solid={solid} />
          <button
            type="button"
            className={cn("flex flex-col gap-1.5", solid ? "text-black" : "text-warm-white")}
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className={cn(
                "block h-px w-6 bg-current transition-transform",
                menuOpen && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-current transition-opacity",
                menuOpen && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-px w-6 bg-current transition-transform",
                menuOpen && "-translate-y-[7px] -rotate-45",
              )}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-black/5 bg-warm-white/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col px-6 py-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={isHome ? link.href : `/${link.href}`}
                onClick={handleNavClick}
                className="border-b border-black/5 py-4 text-sm tracking-[0.2em] text-black/70 uppercase transition-colors last:border-0 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/board"
              onClick={handleNavClick}
              className="border-b border-black/5 py-4 text-sm tracking-[0.2em] text-black/70 uppercase transition-colors hover:text-gold"
            >
              게시판
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

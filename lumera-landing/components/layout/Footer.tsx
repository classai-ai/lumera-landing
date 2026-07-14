import { BRAND } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-black px-6 py-12 text-warm-white md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl tracking-[0.15em]">{BRAND.name}</p>
          <p className="mt-2 text-sm text-warm-white/60">{BRAND.company}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-warm-white/50 md:items-end">
          <a href="#" className="transition-colors hover:text-gold">
            Privacy Policy
          </a>
          <p>© {new Date().getFullYear()} {BRAND.company}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

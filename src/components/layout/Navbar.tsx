"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/today", label: "Today" },
  { href: "/journal", label: "Journal" },
  { href: "/history", label: "History" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Settings" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-beige/60 bg-warm-white/80 backdrop-blur dark:border-ink-700 dark:bg-ink-900/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="font-serif text-lg text-ink-800 dark:text-cream">
          Curiosity <span className="italic text-forest dark:text-forest-light">Engine</span>
        </Link>
        <ul className="flex items-center gap-1 overflow-x-auto text-sm">
          {LINKS.map((l) => {
            const active = path === l.href || path.startsWith(l.href + "/");
            return (
              <li key={l.href}>
                <Link href={l.href} className={`whitespace-nowrap rounded-full px-3 py-1.5 transition-colors ${active ? "bg-forest/10 text-forest-dark dark:text-forest-light" : "text-warm-gray hover:text-ink-800 dark:hover:text-cream"}`}>
                  {l.label}
                </Link>
              </li>
            );
          })}
          <li><ThemeToggle /></li>
        </ul>
      </nav>
    </header>
  );
}

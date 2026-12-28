import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { BracketLink } from "./ui";

const links = [
  { href: "#tentang", label: "Tentang" },
  { href: "#pmos", label: "PMOS" },
  { href: "#ekosistem", label: "Ekosistem" },
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#perangkat", label: "Perangkat" },
  { href: "#kontak", label: "Kontak" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 bg-linear-to-b from-background to-transparent px-5 py-5 md:grid-cols-[1fr_auto_1fr] md:px-12 md:py-7">
        <a href="#top" className="font-display text-3xl tracking-[0.12em] text-foreground">
          SERA
        </a>
        <p className="hidden text-sm font-normal text-foreground md:block">
          Biosensor • Smartwatch • Aplikasi
        </p>
        <div className="flex items-center justify-end gap-6 md:gap-10">
          <BracketLink href="#kontak" className="hidden sm:inline-flex">
            Hubungi kami
          </BracketLink>
          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
            className="group relative flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[7px] outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
          >
            <span
              className={cn(
                "h-px w-9 bg-foreground transition-transform duration-500 ease-out-expo",
                open ? "translate-y-1 rotate-45" : "group-hover:translate-x-1",
              )}
            />
            <span
              className={cn(
                "h-px w-9 bg-foreground transition-transform duration-500 ease-out-expo",
                open ? "-translate-y-1 -rotate-45" : "group-hover:-translate-x-1",
              )}
            />
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        {...(open ? {} : { inert: true })}
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-end bg-background px-5 pb-12 pt-28 transition-[clip-path] duration-700 ease-out-expo md:px-12",
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        )}
      >
        <nav className="flex flex-col">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-6 border-t border-border py-4 outline-hidden md:py-5"
            >
              <span className="label-mono w-8 text-muted-foreground">0{i + 1}</span>
              <span
                className={cn(
                  "text-5xl tracking-tight transition-[transform,opacity] duration-700 ease-out-expo group-hover:translate-x-4 group-focus-visible:translate-x-4 md:text-7xl",
                  open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0",
                )}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                {l.label}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}

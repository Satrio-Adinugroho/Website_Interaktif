import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import {
  aboutText,
  components,
  contactEmail,
  deviceViews,
  disclaimer,
  heroImage,
  phases,
  pmosSources,
  pmosText,
  stats,
} from "./content";
import { useJakartaTime, useScrollVar } from "./hooks";
import { BracketLink, Magnetic, Reveal, RiseText, SectionLabel } from "./ui";

const shell = "px-5 md:px-12";

export function Hero() {
  return (
    <section
      id="top"
      className={cn("relative flex min-h-svh flex-col justify-end overflow-hidden pb-10 pt-32", shell)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-grid-glow pointer-events-none absolute inset-0" />

      <h1 className="relative my-auto max-w-[16ch] pt-16 text-[clamp(2.75rem,7.2vw,6.75rem)] leading-[1.02] tracking-[-0.03em]">
        <RiseText lines={["Kenali tubuhmu,", "lebih menyeluruh."]} startDelay={150} />
      </h1>

      <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <a href="#perangkat" data-cursor="Lihat" className="group block w-44 outline-hidden">
          <p className="label-mono mb-3">Perangkat</p>
          <div className="aspect-4/3 overflow-hidden bg-muted">
            <img
              src={heroImage.url}
              alt={heroImage.alt}
              width={352}
              height={264}
              fetchPriority="high"
              className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110"
            />
          </div>
          <p className="label-mono mt-3 truncate">Wearable biosensor SERA</p>
        </a>
        <div className="max-w-sm">
          <p className="label-mono">
            SERA — Smart Ecosystem for Reproductive Awareness. Ekosistem pemantauan kesehatan
            reproduksi perempuan untuk mendukung kesadaran terhadap PMOS.
          </p>
          <a href="#tentang" className="label-mono mt-8 inline-block text-muted-foreground transition-colors hover:text-foreground">
            [ Gulir ke bawah ]
          </a>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const ref = useScrollVar<HTMLParagraphElement>();
  const words = aboutText.split(" ");
  return (
    <section id="tentang" className={cn("grid gap-10 border-t border-border py-24 md:grid-cols-[1fr_3fr] md:py-40", shell)}>
      <SectionLabel>Tentang</SectionLabel>
      <div>
        <p
          ref={ref}
          className="max-w-[26ch] text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.15] tracking-[-0.02em]"
          style={{ "--p": 0 } as CSSProperties}
        >
          {words.map((w, i) => (
            <span
              key={`${w}-${String(i)}`}
              className="transition-opacity duration-300"
              style={{ opacity: `clamp(0.2, calc(var(--p) * ${words.length * 1.5} - ${i}), 1)` }}
            >
              {w}{" "}
            </span>
          ))}
        </p>
        <Reveal className="mt-14">
          <BracketLink href="#ekosistem">Lihat ekosistem SERA</BracketLink>
        </Reveal>
      </div>
    </section>
  );
}

export function Pmos() {
  return (
    <section id="pmos" className={cn("border-t border-border py-24 md:py-40", shell)}>
      <div className="grid gap-10 md:grid-cols-[1fr_3fr]">
        <SectionLabel>Mengapa PMOS</SectionLabel>
        <div>
          <Reveal>
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.05] tracking-[-0.03em]">
              Banyak yang mengalami, belum banyak yang tahu.
            </h2>
          </Reveal>
          <Reveal className="mt-10">
            <p className="max-w-2xl text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
              {pmosText}
            </p>
            <p className="label-mono mt-5 text-muted-foreground">Sumber: {pmosSources}</p>
          </Reveal>
        </div>
      </div>
      <ul className="mt-16 grid gap-12 md:mt-24 md:grid-cols-3 md:gap-10">
        {stats.map((s, i) => (
          <li key={s.value}>
            <Reveal delay={i * 90} className="border-t border-border pt-6">
              <p className="whitespace-nowrap text-[clamp(2.75rem,5vw,5rem)] leading-none tracking-[-0.04em]">
                {s.value}
              </p>
              <p className="mt-5 max-w-xs text-base font-normal text-muted-foreground">{s.text}</p>
              <p className="label-mono mt-4 text-muted-foreground">[{s.source}]</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ScrollBand({ text }: { text: string }) {
  const ref = useScrollVar<HTMLDivElement>();
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden border-t border-border py-10 md:py-16"
      style={{ "--p": 0 } as CSSProperties}
    >
      <p
        className="whitespace-nowrap text-[clamp(4rem,13vw,13rem)] leading-none tracking-[-0.04em] will-change-transform"
        style={{ transform: "translate3d(calc(var(--p) * -45%), 0, 0)" }}
      >
        {`${text} — ${text} — ${text} —`}
      </p>
    </div>
  );
}

export function Ecosystem() {
  const [active, setActive] = useState(0);
  return (
    <section id="ekosistem" className={cn("grid gap-10 border-t border-border py-24 md:grid-cols-[1fr_3fr] md:py-40", shell)}>
      <div className="md:sticky md:top-32 md:self-start">
        <SectionLabel>Ekosistem</SectionLabel>
        <p className="label-mono mt-6" aria-live="polite">
          Komponen 0{active + 1} / 0{components.length}
        </p>
      </div>
      <ul>
        {components.map((s, i) => {
          const open = i === active;
          return (
            <li key={s.title} className="border-b border-border first:border-t">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
                className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-2 py-6 text-left outline-hidden md:grid-cols-[4rem_minmax(0,1fr)] md:py-8"
              >
                <span className="label-mono text-muted-foreground">0{i + 1}</span>
                <span>
                  <span
                    className={cn(
                      "block text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.05] tracking-[-0.03em] transition-[color,transform] duration-500 ease-out-expo group-focus-visible:translate-x-3",
                      open ? "translate-x-3 text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {s.title}
                  </span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block max-w-xl translate-x-3 pt-5 text-base font-normal leading-relaxed text-muted-foreground md:text-lg">
                        {s.body}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Process() {
  const ref = useScrollVar<HTMLDivElement>();
  return (
    <section id="cara-kerja" className={cn("border-t border-border py-24 md:py-40", shell)}>
      <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
        <SectionLabel>Cara kerja</SectionLabel>
        <Reveal>
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.05] tracking-[-0.03em]">
            Dari data tubuh menjadi pemahaman.
          </h2>
        </Reveal>
      </div>
      <div ref={ref} className="mt-16 md:mt-24" style={{ "--p": 0 } as CSSProperties}>
        <div className="relative h-px bg-border">
          <div
            className="absolute inset-0 origin-left bg-foreground"
            style={{ transform: "scaleX(clamp(0, calc(var(--p) * 1.8), 1))" }}
          />
        </div>
        <ol className="grid gap-12 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 90}>
                <p className="label-mono text-muted-foreground">0{i + 1}</p>
                <h3 className="mt-4 text-3xl tracking-[-0.02em]">{p.title}</h3>
                <ul className="mt-6 space-y-2">
                  {p.items.map((it) => (
                    <li key={it} className="label-mono text-muted-foreground">
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function DeviceCard({ p, offset }: { p: (typeof deviceViews)[number]; offset: boolean }) {
  const ref = useScrollVar<HTMLDivElement>();
  return (
    <article className={cn("group", offset && "md:mt-32")}>
      <div ref={ref} className="aspect-4/3 overflow-hidden bg-muted" style={{ "--p": 0.5 } as CSSProperties}>
        <img
          src={p.image}
          alt={p.alt}
          loading="lazy"
          width={1472}
          height={1104}
          className="size-full object-cover transition-[scale,filter] duration-700 ease-out-expo will-change-transform group-hover:scale-105 md:grayscale md:group-hover:grayscale-0"
          style={{ transform: "translate3d(0, calc((var(--p) - 0.5) * -10%), 0) scale(1.2)", transformOrigin: "50% 25%" }}
        />
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
        <h3 className="truncate text-3xl tracking-[-0.02em]">{p.name}</h3>
        <p className="label-mono text-muted-foreground">{p.tags.map((t) => `[${t}]`).join("")}</p>
      </div>
      <p className="mt-2 max-w-md text-base font-normal text-muted-foreground">{p.text}</p>
    </article>
  );
}

export function Device() {
  return (
    <section id="perangkat" className={cn("border-t border-border py-24 md:py-40", shell)}>
      <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
        <SectionLabel>Perangkat</SectionLabel>
        <Reveal>
          <h2 className="max-w-[16ch] text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.05] tracking-[-0.03em]">
            Biosensor yang dikenakan sehari-hari.
          </h2>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-24 md:grid-cols-2">
        {deviceViews.map((p, i) => (
          <DeviceCard key={p.name} p={p} offset={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const time = useJakartaTime();
  return (
    <footer id="kontak" className={cn("border-t border-border pb-8 pt-24 md:pt-40", shell)}>
      <SectionLabel>Kontak</SectionLabel>
      <Reveal>
        <h2 className="mt-10 text-[clamp(3rem,10vw,10rem)] leading-[0.95] tracking-[-0.04em]">
          Mari mulai
          <br />
          percakapan.
        </h2>
      </Reveal>
      <div className="mt-14">
        <Magnetic>
          <a
            href={`mailto:${contactEmail}`}
            data-cursor="Kirim"
            className="bracket inline-flex items-center px-5 py-5 text-lg sm:px-8 sm:text-xl tracking-[-0.01em] outline-hidden md:text-3xl"
          >
            {contactEmail}
          </a>
        </Magnetic>
      </div>
      <p className="mt-20 max-w-xl text-base font-normal leading-relaxed text-muted-foreground md:mt-32">
        {disclaimer}
      </p>
      <div className="label-mono mt-10 grid gap-4 border-t border-border pt-6 text-muted-foreground sm:grid-cols-3">
        <p>© 2026 SERA</p>
        <p className="sm:text-center">Jakarta, ID · {time || "--:--:--"} WIB</p>
        <a href="#top" className="transition-colors hover:text-foreground sm:text-right">
          [ Kembali ke atas ]
        </a>
      </div>
    </footer>
  );
}

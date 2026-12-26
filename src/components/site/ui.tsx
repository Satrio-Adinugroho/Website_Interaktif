import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "./hooks";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Pulls its child toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className="inline-block transition-transform duration-500 ease-out-expo will-change-transform"
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * strength;
        const dy = (e.clientY - (r.top + r.height / 2)) * strength;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </span>
  );
}

export function BracketLink({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      {...(onClick ? { onClick } : {})}
      className={cn(
        "bracket label-mono inline-flex items-center px-4 py-2.5 text-foreground outline-hidden",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="label-mono text-muted-foreground">[ {children} ]</p>;
}

/** Headline whose words rise in one after another on load. */
export function RiseText({ lines, startDelay = 0 }: { lines: string[]; startDelay?: number }) {
  let i = 0;
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.12em]">
          {line.split(" ").map((word) => {
            const style: CSSProperties = { animationDelay: `${startDelay + i++ * 70}ms` };
            return (
              <span key={word + String(i)} className="rise-word mr-[0.25em]" style={style}>
                {word}
              </span>
            );
          })}
        </span>
      ))}
    </>
  );
}

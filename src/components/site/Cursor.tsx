import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** A ring that trails the pointer and grows over interactive elements. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let started = false;
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!started) {
        started = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
        raf = requestAnimationFrame(loop);
      }
    };
    const onOver = (e: Event) => {
      const t = e.target instanceof Element ? e.target : null;
      setLabel(t?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "");
      setActive(Boolean(t?.closest("a, button, [data-cursor]")));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden opacity-0 pointer-fine:block"
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full border border-foreground transition-[width,height,background-color] duration-300 ease-out-expo",
          label
            ? "size-24 bg-foreground text-background"
            : active
              ? "size-14 bg-foreground/10"
              : "size-7",
        )}
      >
        {label ? <span className="label-mono">{label}</span> : null}
      </div>
    </div>
  );
}

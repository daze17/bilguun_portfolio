"use client";

import { useEffect, useRef, useState } from "react";

import { catScene, catSceneStill } from "./cat_scene_frames";

// Plays the cat scene across the full width of its container.
export const CatScene: React.FC = () => {
  const box = useRef<HTMLDivElement>(null);
  const ruler = useRef<HTMLSpanElement>(null);
  const [columns, setColumns] = useState(0);
  const [frame, setFrame] = useState<number | null>(null);

  // How many characters fit across, re-measured when the width changes
  useEffect(() => {
    const measure = () => {
      if (!box.current || !ruler.current) return;
      const character = ruler.current.getBoundingClientRect().width / 10;
      if (character > 0) {
        setColumns(Math.floor(box.current.clientWidth / character));
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setFrame(0);
    const timer = setInterval(() => setFrame((f) => (f ?? 0) + 1), 110);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      ref={box}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-1 select-none overflow-hidden text-[9px] leading-[1.2] text-zinc-400 sm:text-[13px]"
      style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
    >
      <span ref={ruler} className="invisible absolute">
        0123456789
      </span>
      <pre className="h-[7.2em]" style={{ fontFamily: "inherit" }}>
        {columns > 0 &&
          (frame === null
            ? catSceneStill(columns)
            : catScene(frame, columns))}
      </pre>
    </div>
  );
};

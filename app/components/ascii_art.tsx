"use client";

import { useEffect, useState } from "react";

import { cn } from "@/utils";

// Small animated drawings made of plain characters.
// Each is a function from a frame number to the text for that frame.
// Text between \u0001 and \u0002 is drawn in the "lit screen" colour.

const NOISE = " .:-=+*#";
const LIT = "\u0001";
const END = "\u0002";

const MONITORS = [
  "   .--------.        .------.      .----.     .----------.",
  "   | AAAAAA |        | BBBB |      | CC |     | DDDDDDDD |",
  "   | AAAAAA |        | BBBB |      '-++-'     | DDDDDDDD |",
  "   '---++---'        '--++--'        ||       | DDDDDDDD |",
  "       ||               ||           ||       '----++----'",
  "  .----'|     .---------'|    .------'|            ||",
  "__|     '-----'          '----'       '------------''-----",
];

const monitors = (t: number) =>
  MONITORS.map((line, row) =>
    line.replace(/[ABCD]+/g, (run, offset: number) => {
      const phase = { A: 0, B: 2, C: 4, D: 1 }[run[0] as "A"] ?? 0;
      const chars = run.split("").map((_, i) => {
        if (run[0] === "C" && t % 9 < 2) return " ";
        const v = Math.sin(t * 0.5 + phase + (offset + i) * 0.9 + row) * 0.5 + 0.5;
        return NOISE[3 + Math.floor(v * 4.99)];
      });
      return LIT + chars.join("") + END;
    }),
  ).join("\n");

const cat = (t: number) => {
  const eye = t % 14 < 2 ? "-" : "o";
  const tail = ["~", "/", "~", "\\"][t % 4];
  const z = (t % 20 < 10 ? "z" : " ") + (t % 20 > 4 && t % 20 < 14 ? " z" : "  ");
  return [
    "   /\\_/\\",
    `  ( ${eye}.${eye} )   ${z}`,
    "   > ^ <",
    `  /|   |\\__${tail}`,
    " (_|___|_)",
  ].join("\n");
};

const TERMINAL = [
  "> cd /this-page",
  "no such file or directory",
  "> whoami",
  "bilguun, full-stack developer",
  "> cd /home",
].join("\n");

const terminal = (t: number) =>
  TERMINAL.slice(0, t % (TERMINAL.length + 24)) + (t % 2 ? "_" : " ");

const ART = { monitors, cat, terminal };

export const AsciiArt: React.FC<{
  name: keyof typeof ART;
  className?: string;
}> = ({ name, className }) => {
  // Frame 60 is the still picture shown before the animation starts,
  // and the only one shown when the visitor prefers reduced motion.
  const [frame, setFrame] = useState(60);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setFrame((f) => f + 1), 160);
    return () => clearInterval(timer);
  }, []);

  const parts = ART[name](frame).split(LIT);

  return (
    <pre
      aria-hidden
      className={cn(
        "select-none overflow-hidden text-[9px] leading-[1.2] text-muted sm:text-[13px]",
        className,
      )}
      style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
    >
      {parts.map((part, index) => {
        if (index === 0) return part;
        const [lit, rest] = part.split(END);
        return (
          <span key={index}>
            <span className="text-[#6f9bd6] dark:text-[#9fd0ff]">{lit}</span>
            {rest}
          </span>
        );
      })}
    </pre>
  );
};

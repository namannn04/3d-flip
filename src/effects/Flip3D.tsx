import { AbsoluteFill } from "remotion";
import { C, fonts } from "../theme";
import { HEIGHT, WIDTH } from "../timeline";
import { useBeat } from "../lib/beat";
import { clamp, ease, hash, progress, pulse } from "../lib/motion";
import { EffectFrame } from "../components/EffectFrame";
import { Mark } from "../components/Brand";

const COLS = 8;
const ROWS = 5;
const PW = WIDTH / COLS;
const PH = HEIGHT / ROWS;
const WAVES = [3, 6, 9, 12]; // each wave flips every panel to the next page

const Big = ({ text, fg, sub }: { text: string; fg: string; sub?: string }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontFamily: fonts.display, fontWeight: 900, fontSize: 250, color: fg, letterSpacing: "-0.02em", lineHeight: 1 }}>{text}</div>
    {sub && <div style={{ fontFamily: fonts.mono, fontSize: 34, letterSpacing: "0.3em", color: fg, marginTop: 30 }}>{sub}</div>}
  </div>
);

const PAGES: { bg: string; render: () => React.ReactNode }[] = [
  { bg: C.orange, render: () => <Big text="WE BUILD" fg={C.ink} /> },
  { bg: C.teal, render: () => <Big text="WE LEARN" fg={C.ink} /> },
  { bg: C.paper, render: () => <Big text="CONNECT" fg={C.ink} /> },
  { bg: C.ink2, render: () => <Big text="& GROW" fg={C.orange} /> },
  {
    bg: C.ink,
    render: () => (
      <>
        <Mark size={360} x={WIDTH / 2} y={360} />
        <div style={{ position: "absolute", width: "100%", top: 620, textAlign: "center", fontFamily: fonts.display, fontWeight: 900, fontSize: 200, color: C.paper }}>GEEK ROOM</div>
        <div style={{ position: "absolute", width: "100%", top: 860, textAlign: "center", fontFamily: fonts.mono, fontSize: 30, letterSpacing: "0.3em", color: C.teal }}>LEARN · CONNECT · GROW</div>
      </>
    ),
  },
];

/** delay (in beats) of a panel within each wave — every wave has its own pattern */
const delayFor = (w: number, c: number, r: number) => {
  if (w === 0) return (c + r) * 0.07; // diagonal
  if (w === 1) return Math.hypot(c - (COLS - 1) / 2, r - (ROWS - 1) / 2) * 0.13; // centre-out
  if (w === 2) return hash(c * 13 + r * 7) * 0.8; // random
  return (COLS - 1 - c) * 0.09; // column sweep
};

const Scene = () => {
  const b = useBeat();
  return (
    <AbsoluteFill style={{ backgroundColor: "#050605", perspective: 2000 }}>
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        // fly in
        const fly = ease.outExpo(progress(b, (c + r) * 0.05, 0.8 + (c + r) * 0.05));
        // how far through the flips this panel is
        let page = 0;
        let partial = 0;
        WAVES.forEach((at, w) => {
          const p = progress(b, at + delayFor(w, c, r), at + delayFor(w, c, r) + 0.45);
          if (p >= 1) page++;
          else if (p > 0) partial = p;
        });
        const e = ease.inOutCubic(partial);
        const showing = Math.min(PAGES.length - 1, page + (e >= 0.5 ? 1 : 0));
        const angle = e < 0.5 ? e * 180 : (e - 1) * 180;
        const shade = 1 - 0.5 * Math.abs(Math.sin((angle * Math.PI) / 180));
        const pg = PAGES[showing];
        const gap = 4 + 6 * pulse(b, Math.floor(b), 0.3) * (b > 13 ? 0 : 1);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c * PW + gap / 2,
              top: r * PH + gap / 2,
              width: PW - gap,
              height: PH - gap,
              overflow: "hidden",
              borderRadius: 10,
              background: pg.bg,
              transform: `translateZ(${(1 - fly) * -2400}px) rotateX(${(1 - fly) * 70}deg) rotateY(${angle}deg) translateZ(${Math.abs(Math.sin((angle * Math.PI) / 180)) * 60}px)`,
              filter: `brightness(${shade})`,
              opacity: clamp(fly * 3),
            }}
          >
            <div style={{ position: "absolute", left: -c * PW - gap / 2, top: -r * PH - gap / 2, width: WIDTH, height: HEIGHT }}>{pg.render()}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const Flip3D = () => (
  <EffectFrame id="3d-flip">
    <Scene />
  </EffectFrame>
);

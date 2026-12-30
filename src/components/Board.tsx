"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import scene from "@/scene.json";

type Square = keyof typeof scene.squares;
type Piece = { id: string; img: string; at: Square; hop?: boolean; gone?: boolean };

/** The position before 16. Qb8+, the same one the app's screenshots show. */
const START: Piece[] = [
  ["wk", "king-white", "c1"], ["wq", "queen-white", "b3"], ["wr", "rook-white", "d1"], ["wb", "bishop-white", "g5"],
  ["w1", "pawn-white", "a2"], ["w2", "pawn-white", "b2"], ["w3", "pawn-white", "c2"], ["w4", "pawn-white", "e4"],
  ["w5", "pawn-white", "f2"], ["w6", "pawn-white", "g2"], ["w7", "pawn-white", "h2"],
  ["bk", "king-black", "e8"], ["bq", "queen-black", "e6"], ["bn", "knight-black", "d7"], ["bb", "bishop-black", "f8"],
  ["br", "rook-black", "h8"], ["b1", "pawn-black", "a7"], ["b2", "pawn-black", "e5"], ["b3", "pawn-black", "f7"],
  ["b4", "pawn-black", "g7"], ["b5", "pawn-black", "h7"],
].map(([id, img, at]) => ({ id, img, at }) as Piece);

const MOVES: { id: string; from: Square; to: Square; takes?: string }[] = [
  { id: "wq", from: "b3", to: "b8" },
  { id: "bn", from: "d7", to: "b8", takes: "wq" },
  { id: "wr", from: "d1", to: "d8" },
];

const FIRST = 1500;
const BEAT = 1500;

function positionAfter(count: number): Piece[] {
  return START.map((p) => {
    let { at } = p;
    let gone = false;
    for (const m of MOVES.slice(0, count)) {
      if (m.id === p.id) at = m.to;
      if (m.takes === p.id) gone = true;
    }
    return { ...p, at, gone };
  });
}

/** Stands a piece on its square: the foot of the image sits on the projected centre. */
function stand(from: Square, at: Square): CSSProperties {
  const [, , base] = scene.squares[from];
  const [x, y, size] = scene.squares[at];
  const tx = (x / base) * 100 - 50;
  const ty = ((y * scene.height) / scene.width / base) * 100 - 87;
  return {
    width: `${base}%`,
    transform: `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${(size / base).toFixed(4)})`,
    zIndex: Math.round(y * 10),
  };
}

function cell(square: Square) {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  const g = scene.grid;
  return [g[rank][file], g[rank][file + 1], g[rank + 1][file + 1], g[rank + 1][file]].map((p) => p.join(",")).join(" ");
}

export function Board({ label, game, moves, replay }: { label: string; game: string; moves: string[]; replay: string }) {
  const [count, setCount] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stage = useRef<HTMLDivElement>(null);

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const play = useCallback(
    (wait: number) => {
      stop();
      setCount(0);
      MOVES.forEach((_, i) => timers.current.push(setTimeout(() => setCount(i + 1), wait + i * BEAT)));
    },
    [stop],
  );

  const show = (n: number) => {
    stop();
    setCount(n);
  };

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(MOVES.length);
      return;
    }
    // Plays once, when the board is on screen
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        play(FIRST);
      },
      { threshold: 0.3 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      stop();
    };
  }, [play, stop]);

  const last = count ? MOVES[count - 1] : null;
  const pieces = positionAfter(count);

  return (
    <div className="board" ref={stage}>
      <div className="board-scene" role="img" aria-label={label}>
        <img className="board-surface" src="/img/board-scene.webp" width={scene.width} height={scene.height} alt="" fetchPriority="high" />
        <svg className="board-marks" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {last && <polygon className="mark-from" points={cell(last.from)} />}
          {last && <polygon className="mark-to" points={cell(last.to)} />}
          {(count === 1 || count === 3) && <polygon className="mark-check" points={cell("e8")} />}
        </svg>
        {pieces.map((p, i) => {
          const start = START[i].at;
          return (
            <span key={p.id} className="piece" data-gone={p.gone || undefined} data-moving={last?.id === p.id || undefined} style={stand(start, p.at)}>
              <img className="piece-shadow" src="/img/piece-shadow.webp" width={384} height={384} alt="" />
              <img className="piece-body" src={`/img/${p.img}.webp`} width={384} height={384} alt="" />
            </span>
          );
        })}
      </div>
      <div className="score">
        <p className="score-game">{game}</p>
        <ol className="score-moves">
          {moves.map((m, i) => (
            <li key={m}>
              <button type="button" aria-pressed={count === i + 1} onClick={() => show(i + 1)}>
                {m}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="score-replay" onClick={() => play(500)}>
          {replay}
        </button>
      </div>
    </div>
  );
}

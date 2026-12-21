"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RotateCcw,
  RefreshCw,
  CheckCircle2,
  Zap,
  Sparkles,
} from "lucide-react";
import { ATHLETIC_EASE, SPRING_SNAPPY } from "@/lib/constants";

type DeliveryType =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "6"
  | "Wd"
  | "Nb"
  | "W";

interface BallEvent {
  id: number;
  type: DeliveryType;
  label: string;
  runs: number;
  legal: boolean;
  isWicket: boolean;
  overIndex: number; // 0-based
  batterName: string;
  bowlerName: string;
}

interface BatterState {
  name: string;
  runs: number;
  balls: number;
}

interface BowlerState {
  name: string;
  legalBalls: number;
  runs: number;
  wickets: number;
}

interface MatchState {
  runs: number;
  wickets: number;
  legalBalls: number;
  extras: number;
  batters: [BatterState, BatterState];
  strikerIdx: 0 | 1;
  nextBatterIdx: number;
  bowlers: BowlerState[];
  bowlerIdx: number;
  events: BallEvent[];
  lastBanner: { id: number; text: string; tone: "four" | "six" | "wicket" } | null;
  seq: number;
}

const MAX_OVERS = 6;
const MAX_BALLS = MAX_OVERS * 6;
const MAX_WICKETS = 10;

const BATTING_ORDER = [
  "A. Verma",
  "R. Nair",
  "D. Joshi",
  "P. Mehta",
  "V. Rao",
  "T. Gupta",
  "S. Iyer",
  "H. Singh",
  "M. Deshmukh",
  "N. Kulkarni",
  "K. Bhat",
];

const BOWLING_ORDER = ["K. Patel", "S. Khan", "M. Das"];

function createInitialState(): MatchState {
  // Pre-seed 5 mathematically exact deliveries so the demo feels alive on load:
  // 0.1 Verma 4, 0.2 Verma 0, 0.3 Verma 6, 0.4 Verma 1 (rotates), 0.5 Nair W (Joshi in)
  return {
    runs: 11,
    wickets: 1,
    legalBalls: 5,
    extras: 0,
    batters: [
      { name: BATTING_ORDER[0], runs: 11, balls: 4 },
      { name: BATTING_ORDER[2], runs: 0, balls: 0 },
    ],
    strikerIdx: 1,
    nextBatterIdx: 3,
    bowlers: BOWLING_ORDER.map((name, i) => ({
      name,
      legalBalls: i === 0 ? 5 : 0,
      runs: i === 0 ? 11 : 0,
      wickets: i === 0 ? 1 : 0,
    })),
    bowlerIdx: 0,
    events: [
      {
        id: 1,
        type: "4",
        label: "4",
        runs: 4,
        legal: true,
        isWicket: false,
        overIndex: 0,
        batterName: BATTING_ORDER[0],
        bowlerName: BOWLING_ORDER[0],
      },
      {
        id: 2,
        type: "0",
        label: "•",
        runs: 0,
        legal: true,
        isWicket: false,
        overIndex: 0,
        batterName: BATTING_ORDER[0],
        bowlerName: BOWLING_ORDER[0],
      },
      {
        id: 3,
        type: "6",
        label: "6",
        runs: 6,
        legal: true,
        isWicket: false,
        overIndex: 0,
        batterName: BATTING_ORDER[0],
        bowlerName: BOWLING_ORDER[0],
      },
      {
        id: 4,
        type: "1",
        label: "1",
        runs: 1,
        legal: true,
        isWicket: false,
        overIndex: 0,
        batterName: BATTING_ORDER[0],
        bowlerName: BOWLING_ORDER[0],
      },
      {
        id: 5,
        type: "W",
        label: "W",
        runs: 0,
        legal: true,
        isWicket: true,
        overIndex: 0,
        batterName: BATTING_ORDER[1],
        bowlerName: BOWLING_ORDER[0],
      },
    ],
    lastBanner: null,
    seq: 5,
  };
}

function formatOvers(legalBalls: number): string {
  const ov = Math.floor(legalBalls / 6);
  const rem = legalBalls % 6;
  return `${ov}.${rem}`;
}

function applyDelivery(prev: MatchState, type: DeliveryType): MatchState {
  if (prev.legalBalls >= MAX_BALLS || prev.wickets >= MAX_WICKETS) {
    return prev;
  }

  const isExtra = type === "Wd" || type === "Nb";
  const isWicket = type === "W";
  const legal = !isExtra;
  const runVal = isExtra
    ? 1
    : isWicket
    ? 0
    : parseInt(type, 10);

  const labelMap: Record<DeliveryType, string> = {
    "0": "•",
    "1": "1",
    "2": "2",
    "3": "3",
    "4": "4",
    "6": "6",
    Wd: "Wd",
    Nb: "Nb",
    W: "W",
  };

  const nextSeq = prev.seq + 1;
  const currentOverIdx = Math.floor(prev.legalBalls / 6);
  const activeBatter = prev.batters[prev.strikerIdx];
  const activeBowler = prev.bowlers[prev.bowlerIdx];

  const newBatters: [BatterState, BatterState] = [
    { ...prev.batters[0] },
    { ...prev.batters[1] },
  ];
  const newBowlers = prev.bowlers.map((b) => ({ ...b }));

  let nextBatterIdx = prev.nextBatterIdx;
  let newWickets = prev.wickets;

  if (legal) {
    newBatters[prev.strikerIdx].balls += 1;
    newBowlers[prev.bowlerIdx].legalBalls += 1;
  }

  if (isExtra) {
    newBowlers[prev.bowlerIdx].runs += 1;
  } else if (isWicket) {
    newWickets += 1;
    newBowlers[prev.bowlerIdx].wickets += 1;
    if (nextBatterIdx < BATTING_ORDER.length) {
      newBatters[prev.strikerIdx] = {
        name: BATTING_ORDER[nextBatterIdx],
        runs: 0,
        balls: 0,
      };
      nextBatterIdx += 1;
    }
  } else {
    newBatters[prev.strikerIdx].runs += runVal;
    newBowlers[prev.bowlerIdx].runs += runVal;
  }

  let newStrikerIdx: 0 | 1 = prev.strikerIdx;
  if (!isExtra && !isWicket && runVal % 2 === 1) {
    newStrikerIdx = prev.strikerIdx === 0 ? 1 : 0;
  }

  const newLegalBalls = prev.legalBalls + (legal ? 1 : 0);
  let newBowlerIdx = prev.bowlerIdx;

  // End of over: rotate strike and switch bowler
  if (legal && newLegalBalls % 6 === 0 && newLegalBalls < MAX_BALLS) {
    newStrikerIdx = newStrikerIdx === 0 ? 1 : 0;
    newBowlerIdx = (prev.bowlerIdx + 1) % newBowlers.length;
  }

  let lastBanner: MatchState["lastBanner"] = null;
  if (type === "4") {
    lastBanner = { id: nextSeq, text: "FOUR! Crisp boundary", tone: "four" };
  } else if (type === "6") {
    lastBanner = { id: nextSeq, text: "SIX! Out of the ground", tone: "six" };
  } else if (type === "W") {
    lastBanner = { id: nextSeq, text: "WICKET! Breakthrough!", tone: "wicket" };
  }

  return {
    runs: prev.runs + runVal,
    wickets: newWickets,
    legalBalls: newLegalBalls,
    extras: prev.extras + (isExtra ? 1 : 0),
    batters: newBatters,
    strikerIdx: newStrikerIdx,
    nextBatterIdx,
    bowlers: newBowlers,
    bowlerIdx: newBowlerIdx,
    events: [
      ...prev.events,
      {
        id: nextSeq,
        type,
        label: labelMap[type],
        runs: runVal,
        legal,
        isWicket,
        overIndex: currentOverIdx,
        batterName: activeBatter.name,
        bowlerName: activeBowler.name,
      },
    ],
    lastBanner,
    seq: nextSeq,
  };
}

function chipClasses(type: DeliveryType): string {
  if (type === "4" || type === "6") {
    return "bg-lime border-lime-border text-ink font-extrabold shadow-[0_2px_8px_rgba(200,243,93,0.45)]";
  }
  if (type === "W") {
    return "bg-wicket-red border-wicket-red text-white font-extrabold";
  }
  if (type === "Wd" || type === "Nb") {
    return "bg-lavender border-[#BAC6F4] text-indigo-six font-bold";
  }
  if (type === "0") {
    return "bg-canvas border-border-soft text-ink-muted font-bold";
  }
  return "bg-white border-border-soft text-ink font-bold";
}

function OdometerNumber({ value }: { value: string }) {
  return (
    <span className="inline-flex overflow-hidden h-[1.08em] items-baseline tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "65%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-65%", opacity: 0 }}
          transition={{ duration: 0.24, ease: ATHLETIC_EASE }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function LiveScorerDemo() {
  const [history, setHistory] = useState<MatchState[]>(() => [
    createInitialState(),
  ]);

  const current = history[history.length - 1];
  const isComplete =
    current.legalBalls >= MAX_BALLS || current.wickets >= MAX_WICKETS;

  const crr = useMemo(() => {
    if (current.legalBalls === 0) return "0.00";
    return ((current.runs / current.legalBalls) * 6).toFixed(2);
  }, [current.runs, current.legalBalls]);

  const activeOverIndex = Math.floor(current.legalBalls / 6);

  // Show the latest over being bowled (or the just-finished over if we haven't bowled the next ball yet)
  const displayOverIndex = useMemo(() => {
    if (current.events.length === 0) return 0;
    const latestEventOver = current.events[current.events.length - 1].overIndex;
    const currentOverEvents = current.events.filter(
      (e) => e.overIndex === activeOverIndex
    );
    if (currentOverEvents.length > 0 || current.legalBalls % 6 !== 0) {
      return activeOverIndex;
    }
    return latestEventOver;
  }, [current.events, current.legalBalls, activeOverIndex]);

  const overEvents = useMemo(
    () => current.events.filter((e) => e.overIndex === displayOverIndex),
    [current.events, displayOverIndex]
  );

  const overRuns = useMemo(
    () => overEvents.reduce((sum, e) => sum + e.runs, 0),
    [overEvents]
  );

  const activeBowler = current.bowlers[current.bowlerIdx];

  function handleBall(type: DeliveryType) {
    if (isComplete) return;
    setHistory((prev) => {
      const next = applyDelivery(prev[prev.length - 1], type);
      return [...prev, next];
    });
  }

  function handleUndo() {
    if (history.length <= 1) return;
    setHistory((prev) => prev.slice(0, -1));
  }

  function handleReset() {
    setHistory([createInitialState()]);
  }

  return (
    <section
      id="demo"
      className="relative py-20 sm:py-24 lg:py-28 bg-canvas overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial explanation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: ATHLETIC_EASE }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-field-mint border border-border-soft px-3.5 py-1.5 text-[12px] font-bold tracking-[0.04em] uppercase text-cricket">
              <Zap className="w-3.5 h-3.5" />
              Interactive Demo
            </div>

            <h2 className="text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.045em] text-ink">
              Feel how fast it scores<span className="text-cricket">.</span>
            </h2>

            <p className="text-[16.5px] sm:text-[17.5px] leading-[1.65] text-ink-muted max-w-[500px]">
              No dropdown mazes. No waiting for a spinning loader mid-over. Tap
              any delivery below and watch strike rotation, bowler figures, run
              rate, and over chips update instantaneously — just like on the
              ground.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 max-w-[520px]">
              {[
                {
                  title: "Auto strike rotation",
                  desc: "Odd runs and end-of-over calls flip the active batter automatically.",
                },
                {
                  title: "Instant multi-step undo",
                  desc: "Mis-tap a boundary or wide? Step cleanly back through full ball history.",
                },
                {
                  title: "Proper extras tracking",
                  desc: "Wides and no-balls add +1 without eating into legal deliveries.",
                },
                {
                  title: "Thumb-friendly targets",
                  desc: "Oversized lime boundary pads and red wicket control built for sunlight.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[20px] bg-white border border-border-soft p-4 shadow-[0_3px_10px_rgba(18,38,31,0.04)]"
                >
                  <p className="text-[14px] font-bold text-ink flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cricket shrink-0" />
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-ink-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right interactive phone scorer */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: ATHLETIC_EASE }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[392px] rounded-[34px] bg-forest p-2.5 shadow-[0_24px_56px_rgba(16,46,38,0.22)] border border-moss">
              <div className="rounded-[26px] bg-canvas overflow-hidden">
                {/* Scoreboard Header */}
                <div className="relative bg-forest px-5 pt-4 pb-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-mint-muted">
                        1st Innings · {MAX_OVERS}.0 overs
                      </p>
                      <p className="text-[14.5px] font-bold text-white mt-0.5">
                        Boundary Boys{" "}
                        <span className="text-mint-muted font-medium">vs</span>{" "}
                        Street XI
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 rounded-full bg-moss/80 hover:bg-moss border border-mint-muted/20 px-3 py-1.5 text-[11.5px] font-semibold text-mint-muted hover:text-white transition-colors"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Reset
                    </button>
                  </div>

                  {/* Celebratory pulse badge */}
                  <div className="h-7 mt-2 flex items-center">
                    <AnimatePresence mode="wait">
                      {isComplete ? (
                        <motion.span
                          key="complete"
                          initial={{ opacity: 0, scale: 0.9, y: 4 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={SPRING_SNAPPY}
                          className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-[11.5px] font-extrabold text-ink"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Innings Complete! Tap Reset to replay
                        </motion.span>
                      ) : current.lastBanner ? (
                        <motion.span
                          key={current.lastBanner.id}
                          initial={{ opacity: 0, scale: 0.85, x: -8 }}
                          animate={{ opacity: 1, scale: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={SPRING_SNAPPY}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-extrabold ${
                            current.lastBanner.tone === "wicket"
                              ? "bg-wicket-red text-white"
                              : current.lastBanner.tone === "six"
                              ? "bg-indigo-six text-white"
                              : "bg-lime text-ink"
                          }`}
                        >
                          {current.lastBanner.text}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-mint-muted"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                          Tap any button below to score the next ball
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Main Scoreline */}
                  <div className="mt-1 flex items-end justify-between gap-4">
                    <div className="flex items-baseline gap-2.5">
                      <div className="text-[52px] font-extrabold leading-none tracking-[-0.05em] tabular-nums text-white flex items-baseline">
                        <OdometerNumber value={String(current.runs)} />
                        <span className="text-mint-muted/65 mx-0.5 text-[42px]">
                          /
                        </span>
                        <OdometerNumber value={String(current.wickets)} />
                      </div>
                      <div className="text-[17px] font-bold text-lime tabular-nums pb-1">
                        {formatOvers(current.legalBalls)} ov
                      </div>
                    </div>

                    <div className="text-right pb-1">
                      <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-mint-muted">
                        CRR
                      </p>
                      <p className="text-[20px] font-extrabold tabular-nums text-white leading-tight">
                        {crr}
                      </p>
                      <p className="text-[10.5px] font-medium text-mint-muted tabular-nums">
                        Ext {current.extras}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Batters & Bowler strip */}
                <div className="bg-white px-4 py-3 border-b border-border-soft grid grid-cols-12 gap-2 items-center text-[12.5px]">
                  <div className="col-span-7 space-y-1.5">
                    {current.batters.map((batter, idx) => {
                      const onStrike = idx === current.strikerIdx;
                      return (
                        <div
                          key={`${batter.name}-${idx}`}
                          className={`flex items-center justify-between pr-2 ${
                            onStrike
                              ? "font-extrabold text-ink"
                              : "font-medium text-ink-muted"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <span
                              className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                                onStrike ? "bg-lime border border-lime-border" : "bg-transparent border border-border-soft"
                              }`}
                            />
                            <span className="truncate">
                              {batter.name}
                              {onStrike ? "*" : ""}
                            </span>
                          </span>
                          <span className="font-mono text-[12px] tabular-nums shrink-0 ml-1">
                            {batter.runs}
                            <span className="text-ink-muted font-normal">
                              ({batter.balls})
                            </span>
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="col-span-5 pl-3 border-l border-border-soft text-right">
                    <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                      Bowling
                    </p>
                    <p className="font-bold text-ink truncate">
                      {activeBowler.name}
                    </p>
                    <p className="font-mono text-[11.5px] text-cricket font-semibold tabular-nums">
                      {formatOvers(activeBowler.legalBalls)}-
                      {activeBowler.runs}-{activeBowler.wickets}
                    </p>
                  </div>
                </div>

                {/* Current Over Delivery Chips */}
                <div className="px-4 py-3 bg-canvas border-b border-border-soft">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted tabular-nums">
                      Over {displayOverIndex + 1}
                    </span>
                    <span className="text-[11.5px] font-bold text-cricket tabular-nums">
                      {overRuns} {overRuns === 1 ? "run" : "runs"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 min-h-[34px]">
                    <AnimatePresence initial={false}>
                      {overEvents.map((ev) => (
                        <motion.span
                          key={ev.id}
                          layout
                          initial={{ opacity: 0, x: 18, scale: 0.72 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={SPRING_SNAPPY}
                          className={`w-8 h-8 rounded-full border shrink-0 inline-flex items-center justify-center text-[12px] tabular-nums ${chipClasses(
                            ev.type
                          )}`}
                        >
                          {ev.label}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                    {overEvents.length === 0 && (
                      <span className="text-[12px] text-ink-muted font-medium">
                        New over ready — tap a ball
                      </span>
                    )}
                  </div>
                </div>

                {/* Interactive Keypad */}
                <div className="p-4 bg-white">
                  <div className="grid grid-cols-3 gap-2.5">
                    {(["0", "1", "2", "3", "4", "6"] as const).map((val) => {
                      const isBoundary = val === "4" || val === "6";
                      return (
                        <motion.button
                          key={val}
                          type="button"
                          disabled={isComplete}
                          onClick={() => handleBall(val)}
                          whileTap={isComplete ? undefined : { scale: 0.93 }}
                          transition={SPRING_SNAPPY}
                          aria-label={`Score ${val} runs`}
                          className={`h-[52px] rounded-[18px] border text-[20px] font-extrabold tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cricket disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
                            isBoundary
                              ? "bg-lime border-lime-border text-ink shadow-[0_4px_12px_rgba(200,243,93,0.42)] hover:brightness-97"
                              : "bg-canvas border-border-soft text-ink hover:bg-field-mint/65 hover:border-cricket/35"
                          }`}
                        >
                          {val}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                    <motion.button
                      type="button"
                      disabled={isComplete}
                      onClick={() => handleBall("Wd")}
                      whileTap={isComplete ? undefined : { scale: 0.94 }}
                      transition={SPRING_SNAPPY}
                      className="h-11 rounded-[15px] border border-border-soft bg-field-mint/70 hover:bg-field-mint text-[13.5px] font-bold text-cricket transition-colors disabled:opacity-40 cursor-pointer"
                    >
                      Wide
                    </motion.button>
                    <motion.button
                      type="button"
                      disabled={isComplete}
                      onClick={() => handleBall("Nb")}
                      whileTap={isComplete ? undefined : { scale: 0.94 }}
                      transition={SPRING_SNAPPY}
                      className="h-11 rounded-[15px] border border-border-soft bg-lavender/85 hover:bg-lavender text-[13.5px] font-bold text-indigo-six transition-colors disabled:opacity-40 cursor-pointer"
                    >
                      No ball
                    </motion.button>
                    <motion.button
                      type="button"
                      disabled={isComplete}
                      onClick={() => handleBall("W")}
                      whileTap={isComplete ? undefined : { scale: 0.94 }}
                      transition={SPRING_SNAPPY}
                      className="h-11 rounded-[15px] border border-wicket-red bg-wicket-red hover:brightness-110 text-[13.5px] font-extrabold text-white transition-all disabled:opacity-40 cursor-pointer"
                    >
                      Wicket
                    </motion.button>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border-soft flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleUndo}
                      disabled={history.length <= 1}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-canvas hover:bg-field-mint/60 px-4 py-1.5 text-[12.5px] font-bold text-ink disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Undo
                    </button>
                    <span className="text-[11.5px] font-semibold text-ink-muted tabular-nums">
                      {current.events.length} balls logged
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

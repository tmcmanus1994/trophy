"use client";

import "./theme.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useProgress } from "@/lib/useProgress";
import type { GuideProps, Trophy } from "@/lib/types";
import { TrophyIcon } from "@/components/trophy/TrophyIcon";
import { SyncIndicator } from "@/components/trophy/SyncIndicator";

/* TROPHY-SYNC (29 Nov 2026): seeded additively on first load. */
const EARNED_SEED = [
  "just-like-paradise",
  "paradise-lost",
  "ts-ass-drug-money",
  "trust",
  "baited-my-tackle",
];

/* Jason-only / Lucia-only tags from the roadmap. */
const CHIPS: Record<string, "jason" | "lucia"> = {
  "road-to-rehabilitation": "lucia",
  "bad-luck-i-guess": "lucia",
  "spin-on-this": "jason",
  "fair-game": "jason",
};

const CHAPTERS: Array<{ name: string; trophies: string[] }> = [
  { name: "Chapter 1 — Leonida Keys", trophies: ["just-like-paradise", "paradise-lost"] },
  { name: "Chapter 2 — Port Gellhorn", trophies: ["trust", "ts-ass-drug-money"] },
  { name: "Chapter 3 — Vice City", trophies: ["break-the-bank", "vice-city-baby"] },
  { name: "Chapter 4", trophies: ["family-matters", "dwnfall", "hi-jacked", "top-of-the-world-ma"] },
  { name: "Chapter 5 — The End", trophies: ["snow-storm", "you-gotta-know-when-to-get-off"] },
];

const QUESTLINES = [
  "road-to-rehabilitation",
  "this-was-no-boat-accident",
  "the-lone-rider",
  "supply-and-demand",
  "spin-on-this",
  "lets-go-bowling",
];
const ALONG_THE_WAY = ["stick-fiddler", "baited-my-tackle", "whip-it-good", "hot-together"];
const METERS = [
  "cunning-stunts",
  "one-last-thing",
  "the-shootist",
  "top-fun",
  "earn-cash-not-kudos",
  "you-wainker",
  "positive-mental-attitude",
  "the-goodtime-state",
  "maximum-withdrawal",
  "pest-control",
  "dont-touch-my-deck",
  "dime-on-the-dollar",
  "little-boxes",
  "on-the-spot",
];
const ACTIVITIES = ["master-of-none", "fair-game", "sneakthief", "a-classic-blitz-play"];
const ONE_OFFS = [
  "in-the-beginning",
  "capital-offense",
  "the-truth-is-out-there",
  "ten-pin",
  "catch-me-if-you-can",
  "challenging-tank",
  "gunslinger",
  "retail-therapy",
  "bad-luck-i-guess",
  "personal-best",
  "actions-speak-louder",
  "treat-yo-self",
];

const money = (n: number) => (n >= 1000 ? `$${Math.round(n / 1000)}k` : String(n));

/* Vice City skyline that lights up with neon as completion rises. */
function Skyline({ percent }: { percent: number }) {
  const p = Math.min(100, Math.max(0, percent));
  const buildings =
    "M0 90 L0 62 H22 V38 H40 V62 H52 V26 H74 V50 H88 V14 H112 V58 H126 V34 H150 V70 " +
    "H166 V20 H192 V48 H208 V8 H230 V44 H248 V60 H266 V30 H290 V54 H306 V40 H330 V66 " +
    "H348 V24 H372 V52 H390 V12 H412 V46 H430 V62 H452 V36 H476 V58 H494 V28 H520 V64 " +
    "H540 V44 H560 V72 H600 V90 Z";
  return (
    <svg viewBox="0 0 600 92" role="img" aria-label={`${Math.round(p)}% complete`}>
      <defs>
        <linearGradient id="gta-neon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1fb5b0" />
          <stop offset="0.5" stopColor="#ff4f8b" />
          <stop offset="1" stopColor="#ff8a3d" />
        </linearGradient>
        <clipPath id="gta-reveal">
          <rect x="0" y="0" width={(p / 100) * 600} height="92" />
        </clipPath>
      </defs>
      {/* setting sun behind the towers */}
      <circle cx="300" cy="86" r="52" fill="#ff4f8b" opacity="0.22" />
      <circle cx="300" cy="86" r="30" fill="#ff8a3d" opacity="0.3" />
      {/* dark skyline */}
      <path d={buildings} fill="#1d1335" stroke="#2c1d4e" strokeWidth="1" />
      {/* neon skyline, revealed by completion */}
      <g clipPath="url(#gta-reveal)">
        <path
          d={buildings}
          fill="rgba(255,79,139,0.10)"
          stroke="url(#gta-neon)"
          strokeWidth="2"
          style={{ filter: "drop-shadow(0 0 5px rgba(255,79,139,0.8))" }}
        />
      </g>
      <line x1="0" y1="90.5" x2="600" y2="90.5" stroke="#2c1d4e" strokeWidth="2" />
    </svg>
  );
}

function Counter({
  value,
  target,
  onCommit,
  label,
}: {
  value: number;
  target: number;
  onCommit: (n: number) => void;
  label: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft !== null) {
      const n = parseInt(draft, 10);
      if (!Number.isNaN(n)) onCommit(Math.min(target, Math.max(0, n)));
      setDraft(null);
    }
  };
  const full = value >= target;
  const big = target >= 1000;
  return (
    <span className="counter">
      <input
        type="number"
        className={`count-input num${big ? " money" : ""}`}
        min={0}
        max={target}
        value={draft ?? value}
        aria-label={`${label} count`}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
      <span className={`count-total${full ? " full" : ""}`}>/ {money(target)}</span>
      <button
        type="button"
        className="plus"
        aria-label={`Add to ${label}`}
        onClick={() => onCommit(Math.min(target, value + (big ? 1000 : 1)))}
      >
        {big ? "+1k" : "+1"}
      </button>
    </span>
  );
}

function AppHead({
  icon,
  tone,
  name,
  sub,
  tag,
}: {
  icon: string;
  tone: string;
  name: string;
  sub?: string;
  tag?: string;
}) {
  return (
    <div className="app-head">
      <span className={`app-icon ${tone}`}>{icon}</span>
      <div>
        <p className="app-name">{name}</p>
        {sub && <p className="app-sub">{sub}</p>}
      </div>
      <span className="spacer" />
      {tag && <span className="app-tag num">{tag}</span>}
    </div>
  );
}

export default function GtaGuide({ game }: GuideProps) {
  const { isDone, toggle, markDone, getValue, setValue, completion, syncState } =
    useProgress(game.slug, game.trophies);

  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    if (syncState !== "synced" && syncState !== "local") return;
    seededRef.current = true;
    for (const id of EARNED_SEED) markDone(id, "trophy");
  }, [syncState, markDone]);

  const byId = new Map(game.trophies.map((t) => [t.id, t]));
  const t = (id: string) => byId.get(id) as Trophy;
  const countOf = (id: string) => getValue(`${id}::count`);

  const check = (id: string) => (
    <input
      type="checkbox"
      checked={isDone(id)}
      onChange={() => toggle(id, "trophy")}
      aria-label={`Mark ${t(id).name} earned`}
    />
  );

  const row = (id: string) => {
    const trophy = t(id);
    const done = isDone(id);
    const cval = trophy.counter ? countOf(id) : 0;
    const met = trophy.counter ? cval >= trophy.counter : false;
    const plain = (trophy.steps ?? []).filter((s) => !s.target);
    const targeted = (trophy.steps ?? []).filter((s) => s.target);
    return (
      <div key={id} className={`trow${done ? " done" : ""}`}>
        {check(id)}
        <div className="body">
          <div className="thead-line">
            <TrophyIcon type={trophy.type} size={15} dim={!done} />
            <span className="tname">{trophy.name}</span>
            {CHIPS[id] && (
              <span className={`chip ${CHIPS[id]}`}>{CHIPS[id]} only</span>
            )}
            {met && !done && <span className="badge met">Target met</span>}
            <span className="spacer" />
            {trophy.counter && (
              <Counter
                value={cval}
                target={trophy.counter}
                onCommit={(n) => setValue(`${id}::count`, n)}
                label={trophy.name}
              />
            )}
          </div>
          <p className="tdesc">{trophy.description}</p>
          {trophy.counter && (
            <div className={`cbar${met ? " full" : ""}`}>
              <i style={{ width: `${Math.min(100, (cval / trophy.counter) * 100)}%` }} />
            </div>
          )}
          {plain.length > 0 && (
            <div className={`steps${plain.length <= 5 ? " single" : ""}`}>
              {plain.map((s) => {
                const sid = `${id}::${s.id}`;
                return (
                  <label key={s.id} className={`step${isDone(sid) ? " done" : ""}`}>
                    <input
                      type="checkbox"
                      checked={isDone(sid)}
                      onChange={() => toggle(sid, "step")}
                    />
                    <span>{s.text}</span>
                  </label>
                );
              })}
            </div>
          )}
          {targeted.map((s) => {
            const sid = `${id}::${s.id}`;
            const val = getValue(sid);
            return (
              <div key={s.id} className="tstep">
                <span>{s.text}</span>
                <span className="spacer" />
                <Counter
                  value={val}
                  target={s.target!}
                  onCommit={(n) => setValue(sid, n)}
                  label={s.text}
                />
              </div>
            );
          })}
          {trophy.note && (
            <div className="tnote">
              <ReactMarkdown>{trophy.note}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="gta">
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Figtree:wght@400;600;700;800&display=swap"
      />
      <div className="wrap">
        <header>
          <p className="kicker" style={{ textAlign: "left" }}>
            <Link href="/">← Trophy Room</Link> &nbsp;/&nbsp; {game.platform}{" "}
            &nbsp;/&nbsp; {game.developer}
          </p>
          <p className="gta-word">Grand Theft Auto</p>
          <h1 className="vi">VI</h1>
          <p className="plat-line">
            <TrophyIcon type="platinum" size={15} /> {game.platinumName} —
            nothing missable, no mission medals, ~200 hours of Leonida
          </p>
          <div className="meta-row">
            <span>
              Difficulty <b>{game.difficulty}/10</b>
            </span>
            <span className="num">
              {(["platinum", "gold", "silver", "bronze"] as const)
                .map(
                  (type) =>
                    `${completion.byType[type].earned}/${completion.byType[type].total}`
                )
                .join(" · ")}{" "}
              <b>P·G·S·B</b>
            </span>
            <SyncIndicator state={syncState} />
          </div>
          <div className="skyline-box">
            <Skyline percent={completion.percent} />
            <p className="skyline-lbl num">
              <b>
                {completion.earned}/{completion.total}
              </b>{" "}
              — the neon comes on at {completion.percent}%
            </p>
          </div>
        </header>

        {/* ---------- Phase 1: story ---------- */}
        <section>
          <div className="app">
            <AppHead
              icon="01"
              tone="sunset"
              name="Missions"
              sub={game.phases?.[0]?.summary}
              tag={`${CHAPTERS.flatMap((c) => c.trophies).filter((id) => isDone(id)).length}/${CHAPTERS.flatMap((c) => c.trophies).length} story`}
            />
            {CHAPTERS.map((ch) => {
              const doneAll = ch.trophies.every((id) => isDone(id));
              return (
                <div key={ch.name} className="chapter">
                  <p className={`ch-name${doneAll ? " done-ch" : ""}`}>{ch.name}</p>
                  {ch.trophies.map(row)}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <div className="app">
            <AppHead
              icon="☎"
              tone="teal"
              name="Contacts"
              sub="Questlines that call, text, and nag — take them as they show up"
            />
            {QUESTLINES.map(row)}
          </div>
        </section>

        <section>
          <div className="app">
            <AppHead
              icon="✓"
              tone="night"
              name="Along the way"
              sub="Scan traffic, play the arcade, outrun the heat"
            />
            {ALONG_THE_WAY.map(row)}
          </div>
        </section>

        {/* ---------- Phase 2: 100% ---------- */}
        <section>
          <div className="app">
            <AppHead
              icon="02"
              tone="violet"
              name="100% Checklist"
              sub="Unlocks under Progress › Stats after the credits — everything already counts"
            />
            {row("a-long-road")}
          </div>
        </section>

        <section>
          <div className="app">
            <AppHead
              icon="📊"
              tone="violet"
              name="Stats"
              sub="The tracked grinds — mirror the in-game numbers here now and then"
              tag={`${METERS.filter((id) => isDone(id) || countOf(id) >= (t(id).counter ?? Infinity)).length}/${METERS.length} done`}
            />
            {METERS.map(row)}
          </div>
        </section>

        <section>
          <div className="app">
            <AppHead
              icon="🎣"
              tone="teal"
              name="Activities"
              sub="One of everything, plus the clean jewelry job"
            />
            {ACTIVITIES.map(row)}
          </div>
        </section>

        {/* ---------- Phase 3: cleanup ---------- */}
        <section>
          <div className="app">
            <AppHead
              icon="03"
              tone="sunset"
              name="Strangers & Freaks"
              sub="Not part of 100% — the easiest thing in Leonida to forget"
            />
            {row("strangers-and-freaks")}
          </div>
        </section>

        <section>
          <div className="app">
            <AppHead
              icon="👽"
              tone="night"
              name="One-offs & Easter Eggs"
              sub="Cocktails, UFOs, tanks, and a blue Banshee through a window"
            />
            {ONE_OFFS.map(row)}
          </div>
        </section>

        {/* ---------- Platinum ---------- */}
        <div className={`plat-card${isDone("vice-got-a-price") ? " ready" : ""}`}>
          <TrophyIcon type="platinum" size={26} dim={!isDone("vice-got-a-price")} />
          <div style={{ flex: 1 }}>
            <span className="tname">Vice Got a Price!</span>
            <p className="tdesc">
              Congratulations — you&rsquo;re a Leonida Legend. The skyline
              above goes full neon when this lands.
            </p>
          </div>
          {check("vice-got-a-price")}
        </div>

        <footer>
          <p>
            Checkboxes and counters sync to your Trophy Room account;
            Cmd/Ctrl+Z undoes an accidental tick. Hard saves at every chapter
            start and end — there is no mission replay. The Vault picks up the
            platinum on its own.
          </p>
        </footer>
      </div>
    </div>
  );
}

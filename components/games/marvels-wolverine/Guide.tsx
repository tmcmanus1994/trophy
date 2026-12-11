"use client";

import "./theme.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useProgress } from "@/lib/useProgress";
import type { GuideProps, Trophy } from "@/lib/types";
import { TrophyIcon } from "@/components/trophy/TrophyIcon";
import { SyncIndicator } from "@/components/trophy/SyncIndicator";

/* The 9 still in play after the story (PSNProfiles, Dec 10 2026). Every
   other trophy was earned and is seeded additively on first load. */
const REMAINING = new Set([
  "im-the-best-there-is",
  "crate-collector",
  "full-barrel",
  "pathways-of-the-mind",
  "repressed-memories",
  "adamantium-armory",
  "secondary-mutations",
  "ultimate-predator",
  "cut-just-as-deep",
]);

/* Manual counters seeded to the Dec 10 values; raiseValue never lowers a
   number already entered. */
const COUNTER_SEED: Record<string, number> = {
  "ultimate-predator": 34,
  "adamantium-armory": 17,
  "secondary-mutations": 6,
  "cut-just-as-deep": 37,
};

/* Crates, whisky and doors are counted from the route: base found before
   the route, plus each ticked item (crate steps carry how many they hold). */
const FOUND_BEFORE_ROUTE = {
  "crate-collector": 45,
  "full-barrel": 7,
  "pathways-of-the-mind": 13,
} as const;

type Kind = "crate" | "whisky" | "door";
interface RouteItem {
  kind: Kind;
  trophy: keyof typeof FOUND_BEFORE_ROUTE;
  step: string;
  n: number;
}
interface Stop {
  name: string;
  exit: string;
  call?: string;
  items: RouteItem[];
}

const crate = (step: string, n: number): RouteItem => ({ kind: "crate", trophy: "crate-collector", step, n });
const whisky = (step: string): RouteItem => ({ kind: "whisky", trophy: "full-barrel", step, n: 1 });
const door = (step: string): RouteItem => ({ kind: "door", trophy: "pathways-of-the-mind", step, n: 1 });

const ROUTE: Stop[] = [
  { name: "Raise Some Hell", exit: "the bottle, right after the Nightmare Door", items: [whisky("s1")] },
  { name: "Knock Knock", exit: "the bottle", items: [crate("s1", 1), whisky("s2")] },
  { name: "Mutant Detected", exit: "the bottle", items: [whisky("s3")] },
  { name: "One Last Mission", exit: "pier crate", items: [whisky("s4"), crate("s2", 2)] },
  { name: "Get Angry", exit: "storage room crate", items: [crate("s3", 3)] },
  {
    name: "Bad Blood",
    exit: "last crate",
    call: "Last Nightmare Door is here — play its trial to Bronze while you're in it.",
    items: [door("s1"), crate("s4", 3), whisky("s5")],
  },
  { name: "In the Shadows", exit: "zipline crate after the Fist", items: [crate("s5", 4), whisky("s6"), whisky("s7")] },
  { name: "Death Comes to Death", exit: "elevator crate", items: [crate("s6", 1)] },
  {
    name: "We Were Wrong",
    exit: "warehouse stairs crate",
    call: "Helix Claws online from here — R1 area blast in every fight.",
    items: [crate("s7", 3), whisky("s8")],
  },
  { name: "Hell Followed With Him", exit: "shrine crate", items: [crate("s8", 1), whisky("s9")] },
  { name: "Sinister Tidings", exit: "the crate", items: [crate("s9", 1)] },
  { name: "Way Down Low", exit: "Little Uncle", items: [crate("s10", 1), whisky("s10"), whisky("s11")] },
  { name: "Roll The Dice", exit: "elevator crate", items: [crate("s11", 1), whisky("s12")] },
  { name: "Field Test", exit: "market stalls crate", items: [crate("s12", 2), whisky("s13")] },
];

const COUNTERS = ["ultimate-predator", "adamantium-armory", "secondary-mutations", "cut-just-as-deep"];

/* Step text leads with the mission name, which the route card already
   shows — trim it to what's useful mid-mission. */
function itemText(kind: Kind, text: string) {
  if (kind === "crate") return text.replace(/^[^(]*\([^)]*\)\.\s*/, "");
  return text.replace(/^[^:]*:\s*/, "");
}

/* Three claw slashes: each is a Rage Tier; they fill in sequence and the
   whole set goes berserker red at the platinum. */
function ClawMeter({ percent, plat }: { percent: number; plat: boolean }) {
  const p = Math.min(100, Math.max(0, percent)) / 100;
  const tier = p >= 1 ? 3 : Math.floor(p * 3) + (p > 0 ? 1 : 0);
  const fills = [0, 1, 2].map((i) => Math.min(1, Math.max(0, p * 3 - i)));
  return (
    <div className="claw-col">
      <div
        className={`claws${plat ? " rage" : ""}`}
        role="img"
        aria-label={`${Math.round(p * 100)}% complete — Rage Tier ${tier}`}
      >
        {fills.map((f, i) => (
          <span key={i} className="claw">
            <i style={{ height: `${f * 100}%` }} />
          </span>
        ))}
      </div>
      <p className="lbl num">
        <b>{Math.round(p * 100)}%</b> — <span className="tier">Rage Tier {tier}</span>
      </p>
    </div>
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
  return (
    <span className="counter">
      <input
        type="number"
        className="count-input"
        min={0}
        max={target}
        value={draft ?? value}
        aria-label={`${label} count`}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
      />
      <span className={`count-total${full ? " full" : ""}`}>/ {target}</span>
      <button
        type="button"
        className="plus"
        aria-label={`Add one to ${label}`}
        onClick={() => onCommit(Math.min(target, value + 1))}
      >
        +1
      </button>
    </span>
  );
}

export default function WolverineGuide({ game }: GuideProps) {
  const { isDone, toggle, markDone, raiseValue, getValue, setValue, completion, syncState, seedReady } =
    useProgress(game.slug, game.trophies);

  const seededRef = useRef(false);
  useEffect(() => {
    if (seededRef.current) return;
    if (!seedReady) return;
    seededRef.current = true;
    for (const t of game.trophies) {
      if (!REMAINING.has(t.id)) markDone(t.id, "trophy", "psnprofiles");
    }
    for (const [id, value] of Object.entries(COUNTER_SEED)) {
      raiseValue(`${id}::count`, value, "psnprofiles");
    }
  }, [seedReady, markDone, raiseValue, game.trophies]);

  const byId = new Map(game.trophies.map((t) => [t.id, t]));
  const t = (id: string) => byId.get(id) as Trophy;
  const stepOf = (trophy: string, step: string) =>
    t(trophy).steps?.find((s) => s.id === step);
  const stepText = (trophy: string, step: string) => stepOf(trophy, step)?.text ?? "";
  const itemId = (it: RouteItem) => `${it.trophy}::${it.step}`;

  const found = (trophy: keyof typeof FOUND_BEFORE_ROUTE) =>
    FOUND_BEFORE_ROUTE[trophy] +
    ROUTE.flatMap((s) => s.items)
      .filter((it) => it.trophy === trophy && isDone(itemId(it)))
      .reduce((sum, it) => sum + it.n, 0);

  const cleared = ROUTE.filter((s) => s.items.every((it) => isDone(itemId(it)))).length;

  const check = (id: string) => (
    <input
      type="checkbox"
      checked={isDone(id)}
      onChange={() => toggle(id, "trophy")}
      aria-label={`Mark ${t(id).name} earned`}
    />
  );

  const bar = (id: string, value: number, auto: boolean) => {
    const target = t(id).counter!;
    const full = value >= target;
    return (
      <div key={id} className={`bar-row${full ? " full" : ""}`}>
        <div className="bar-top">
          {check(id)}
          <TrophyIcon type={t(id).type} size={14} dim={!isDone(id)} />
          <span className="bar-lbl">{t(id).name}</span>
          {full && !isDone(id) && <span className="badge met">Target met</span>}
          <span className="spacer" />
          {auto ? (
            <span className="bar-val num">
              <b>{value}</b>/{target}
            </span>
          ) : (
            <Counter
              value={value}
              target={target}
              onCommit={(n) => setValue(`${id}::count`, n)}
              label={t(id).name}
            />
          )}
        </div>
        <div className={`cbar${full ? " full" : ""}`}>
          <i style={{ width: `${Math.min(100, (value / target) * 100)}%` }} />
        </div>
        {auto && <p className="bar-auto" style={{ marginTop: 5 }}>Fills as you tick the route</p>}
      </div>
    );
  };

  const doneTrophies = game.trophies.filter((x) => !REMAINING.has(x.id));
  const doneCount = doneTrophies.filter((x) => isDone(x.id)).length;

  return (
    <div className={`wlv${isDone("im-the-best-there-is") ? " plat" : ""}`}>
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
      />
      <div className="wrap">
        <header>
          <div>
            <p className="kicker">
              <Link href="/">← Trophy Room</Link> &nbsp;/&nbsp; {game.platform}{" "}
              &nbsp;/&nbsp; {game.developer}
            </p>
            <h1>
              <span className="marvels">Marvel&rsquo;s</span>
              <span className="big">Wolverine</span>
            </h1>
            <p className="plat-line">
              <TrophyIcon type="platinum" size={15} /> {game.platinumName} —
              story done, {completion.total - completion.earned} left, all cleanup
            </p>
            <div className="meta-row">
              <span>
                Route <b className="num">{cleared}/14</b> missions
              </span>
              <span className="num">
                {(["platinum", "gold", "silver", "bronze"] as const)
                  .map((type) => `${completion.byType[type].earned}/${completion.byType[type].total}`)
                  .join(" · ")}{" "}
                <b>P·G·S·B</b>
              </span>
              <SyncIndicator state={syncState} />
            </div>
          </div>
          <ClawMeter
            percent={completion.percent}
            plat={isDone("im-the-best-there-is") || completion.percent >= 100}
          />
        </header>

        {/* ═══ Setup ═══ */}
        <div className="panel">
          <ul className="setup">
            <li><b>The Man</b> difficulty</li>
            <li>Settings › Visuals: <b>Collectibles + Interact Shader</b> on</li>
            <li>Equip <b>Crate Finder</b> and <b>Whisky Finder</b> Adaptations</li>
            <li>Replay from the <b>bed in the Nightmare Cabin</b></li>
            <li>Items save on pickup — <b>quit right after the last one</b></li>
            <li>Partly-done missions: sweep every spot in order; found ones won&rsquo;t be there</li>
          </ul>
        </div>

        {/* ═══ Cleanup route ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">01</span>
            <h2>
              <span className="disp">Cleanup Route</span>
            </h2>
          </div>
          <p className="sec-sum">
            14 replays in speedrun order: 23 crates, 13 whisky bottles and the
            last Nightmare Door. Tick items as they pop — the bars below fill
            with them.
          </p>
          <div className="route">
            {ROUTE.map((stop, i) => {
              const done = stop.items.filter((it) => isDone(itemId(it))).length;
              const all = done === stop.items.length;
              return (
                <div key={stop.name} className={`stop${all ? " cleared" : ""}`}>
                  <div className="stop-head">
                    <span className="stop-num num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="stop-name">{stop.name}</span>
                    <span className="spacer" />
                    <span className="stop-tally num">
                      {all ? "cleared" : `${done}/${stop.items.length}`}
                    </span>
                  </div>
                  {stop.call && <p className="stop-call">⚡ {stop.call}</p>}
                  <p className="stop-exit">
                    Exit after: <b>{stop.exit}</b>
                  </p>
                  <div className="items">
                    {stop.items.map((it) => {
                      const id = itemId(it);
                      const label =
                        it.kind === "crate"
                          ? `Crate${it.n > 1 ? ` ×${it.n}` : ""}`
                          : it.kind === "whisky"
                            ? "Whisky"
                            : "Door";
                      return (
                        <label key={id} className={`item${isDone(id) ? " done" : ""}`}>
                          <input
                            type="checkbox"
                            checked={isDone(id)}
                            onChange={() => toggle(id, "step")}
                            aria-label={`${stop.name} ${label}`}
                          />
                          <span className={`ichip ${it.kind}`}>{label}</span>
                          <span className="itext">
                            <ReactMarkdown
                              components={{ p: ({ children }) => <>{children}</> }}
                            >
                              {itemText(it.kind, stepText(it.trophy, it.step))}
                            </ReactMarkdown>
                            {(stepOf(it.trophy, it.step)?.links ?? []).length > 0 && (
                              <span className="ilinks">
                                {stepOf(it.trophy, it.step)!.links!.map((l) => (
                                  <a
                                    key={l.url + l.label}
                                    href={l.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={/youtu\.?be/.test(l.url) ? "vid" : undefined}
                                  >
                                    {l.label}
                                  </a>
                                ))}
                              </span>
                            )}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══ Counters ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">02</span>
            <h2>
              <span className="disp">Counters</span>
            </h2>
          </div>
          <p className="sec-sum">
            Collectibles fill from the route. Level, suits, adaptation and
            Helix kills ride along — mirror the in-game numbers now and then.
            After the crate route: Touchpad › Suits, craft 3 more.
          </p>
          <div className="panel">
            <div className="bars">
              {bar("crate-collector", found("crate-collector"), true)}
              {bar("full-barrel", found("full-barrel"), true)}
              {bar("pathways-of-the-mind", found("pathways-of-the-mind"), true)}
              {COUNTERS.map((id) => bar(id, getValue(`${id}::count`), false))}
            </div>
          </div>
          <div className="panel">
            {COUNTERS.map((id) => (
              <div key={id} className={`trow${isDone(id) ? " done" : ""}`}>
                <div className="body">
                  <div className="thead-line">
                    <TrophyIcon type={t(id).type} size={15} dim={!isDone(id)} />
                    <span className="tname">{t(id).name}</span>
                  </div>
                  {t(id).note && (
                    <div className="tnote">
                      <ReactMarkdown>{t(id).note!}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ Gate before the finale ═══ */}
        <div className="gate">
          <span className="mark">!</span>
          <p>
            <b>Before the hidden trial:</b> every one of the 14 trial
            figurines needs at least <b>Bronze</b>. The 14th door is in Bad
            Blood — clear its trial on the route. Adamantium isn&rsquo;t
            needed; Adamantium Dreams is already done.
          </p>
        </div>

        {/* ═══ Finale ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">03</span>
            <h2>
              <span className="disp">Nightmare Cabin Finale</span>
            </h2>
          </div>
          <p className="sec-sum">{game.phases?.find((p) => p.id === "p4")?.summary}</p>
          <div className="panel">
            <div className={`trow${isDone("repressed-memories") ? " done" : ""}`}>
              {check("repressed-memories")}
              <div className="body">
                <div className="thead-line">
                  <TrophyIcon type="gold" size={15} dim={!isDone("repressed-memories")} />
                  <span className="tname">Repressed Memories</span>
                </div>
                <p className="tdesc">{t("repressed-memories").description}</p>
                <div className="steps">
                  {(t("repressed-memories").steps ?? []).map((s) => {
                    const sid = `repressed-memories::${s.id}`;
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
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Platinum ═══ */}
        <div className={`plat-card${isDone("im-the-best-there-is") ? " ready" : ""}`}>
          <TrophyIcon type="platinum" size={26} dim={!isDone("im-the-best-there-is")} />
          <div style={{ flex: 1 }}>
            <span className="tname">I&rsquo;m The Best There Is...</span>
            <p className="tdesc">
              ...and what I do is collect every last trophy. Pops the moment
              the eighth one above lands.
            </p>
          </div>
          {check("im-the-best-there-is")}
        </div>

        {/* ═══ Done ═══ */}
        <details className="done-list">
          <summary>
            <span className="disp">Done</span>
            <span className="badge num">
              {doneCount}/{doneTrophies.length} earned
            </span>
          </summary>
          <div className="done-grid">
            {doneTrophies.map((x) => (
              <label key={x.id} className="done-item">
                <input
                  type="checkbox"
                  checked={isDone(x.id)}
                  onChange={() => toggle(x.id, "trophy")}
                />
                <TrophyIcon type={x.type} size={12} dim={!isDone(x.id)} />
                {x.name}
              </label>
            ))}
          </div>
        </details>

        <footer>
          <p>
            Route ticks and counters sync to your Trophy Room account;
            Cmd/Ctrl+Z undoes an accidental tick. When the platinum lands,
            the claws go red and the Vault picks it up on its own.
          </p>
        </footer>
      </div>
    </div>
  );
}

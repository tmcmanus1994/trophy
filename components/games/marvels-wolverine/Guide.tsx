"use client";

import "./theme.css";
import { useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { useProgress } from "@/lib/useProgress";
import type { GuideProps, Trophy } from "@/lib/types";
import { TrophyIcon } from "@/components/trophy/TrophyIcon";
import { SyncIndicator } from "@/components/trophy/SyncIndicator";

/* Mission spine, in play order — including the two swaps the trophy list
   shows out of order (Monster In Me before Struck Dead; Put Him Down
   before A Previous Life). */
interface MissionRow {
  name: string;
  where?: string;
  tip?: string;
  trophies: string[];
}
const ACTS: Array<{ id: string; label: string; missions: MissionRow[] }> = [
  {
    id: "canada",
    label: "Act I — Canada",
    missions: [
      { name: "Prologue", tip: "Tornado Spin unlocks here — start working the 75 spin kills immediately.", trophies: [] },
      { name: "Homecoming", trophies: ["suit-up"] },
      { name: "A Debt Repaid", trophies: ["hot-head"] },
      { name: "Last Meal", trophies: ["omega-dead"] },
      { name: "The One That Got Away", tip: "Big mission: second Nightmare Gate, the forklift impale, Callisto's journal, then the highway chase.", trophies: ["waking-nightmare", "shish-kebab", "greased", "road-rage"] },
      { name: "Raise Some Hell", trophies: ["recycled", "hell-raisers"] },
      { name: "Something Much Stronger", trophies: ["berserker-unleashed"] },
      { name: "Mutant Detected", trophies: ["kicked-the-bucket"] },
      { name: "One Last Mission", trophies: ["a-firm-handshake"] },
    ],
  },
  {
    id: "japan",
    label: "Act II — Japan",
    missions: [
      { name: "Jetlag", trophies: ["crash-course", "ground-control"] },
      { name: "In the Shadows", trophies: ["thats-cheating", "careful-what-you-wish-for"] },
      { name: "Get Angry", trophies: ["poseidons-kiss"] },
      { name: "We Were Wrong", tip: "Jean's blind unlocks near the end — the Blindsided farm opens next mission.", trophies: ["saturn-slam"] },
      { name: "Hell Followed With Him", tip: "Blindsided farm: blind the forest groups at the start, stealth-kill, restart checkpoint.", trophies: [] },
      { name: "Death Comes to Death", tip: "Helix Claws unlock at the end — from here, use them every time they're off cooldown (100 kills).", trophies: ["the-monster-in-me"] },
      { name: "Death's Match", trophies: ["struck-dead"] },
    ],
  },
  {
    id: "madripoor",
    label: "Act III — Madripoor & the End",
    missions: [
      { name: "Roll The Dice", trophies: ["undercover"] },
      { name: "Red Right Hand", tip: "Slash every market stall the moment the Sabretooth fight starts.", trophies: ["harmers-market", "had-to-put-him-down"] },
      { name: "Don't Go Gentle", trophies: ["a-previous-life"] },
      { name: "This Was The Dream", trophies: ["small-mercies"] },
      { name: "No Coming Back", trophies: ["a-sinister-end", "one-more-story"] },
    ],
  },
];

const GRIND = ["spiral-cut", "parry-perfected", "cache-crusher", "cut-just-as-deep", "blindsided"];
const COLLECT = ["crate-collector", "full-barrel", "pathways-of-the-mind"];

/* Three claw slashes: each is a Rage Tier; they fill in sequence and the
   whole set goes berserker red at the platinum. */
function ClawMeter({ percent, plat }: { percent: number; plat: boolean }) {
  const p = Math.min(100, Math.max(0, percent)) / 100;
  const tier = p >= 1 ? 3 : Math.floor(p * 3) + (p > 0 ? 1 : 0);
  const fills = [0, 1, 2].map((i) =>
    Math.min(1, Math.max(0, p * 3 - i))
  );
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
  const { isDone, toggle, getValue, setValue, completion, syncState } =
    useProgress(game.slug, game.trophies);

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

  const row = (id: string, withCounter = true) => {
    const trophy = t(id);
    const done = isDone(id);
    const cval = trophy.counter ? countOf(id) : 0;
    const met = trophy.counter ? cval >= trophy.counter : false;
    return (
      <div key={id} className={`trow${done ? " done" : ""}`}>
        {check(id)}
        <div className="body">
          <div className="thead-line">
            <TrophyIcon type={trophy.type} size={15} dim={!done} />
            <span className="tname">{trophy.name}</span>
            {met && !done && <span className="badge met">Target met</span>}
            <span className="spacer" />
            {withCounter && trophy.counter && (
              <Counter
                value={cval}
                target={trophy.counter}
                onCommit={(n) => setValue(`${id}::count`, n)}
                label={trophy.name}
              />
            )}
          </div>
          <p className="tdesc">{trophy.description}</p>
          {withCounter && trophy.counter && (
            <div className={`cbar${met ? " full" : ""}`}>
              <i style={{ width: `${Math.min(100, (cval / trophy.counter) * 100)}%` }} />
            </div>
          )}
          {trophy.steps && (
            <div className="steps">
              {trophy.steps.map((s) => {
                const sid = `${trophy.id}::${s.id}`;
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
          {trophy.note && (
            <div className="tnote">
              <ReactMarkdown>{trophy.note}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    );
  };

  const crates = countOf("crate-collector");
  const bottles = countOf("full-barrel");
  const doors = countOf("pathways-of-the-mind");
  const found = crates + bottles + doors;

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
              one clean run on &ldquo;The Man&rdquo;, nothing missable
            </p>
            <div className="meta-row">
              <span>
                Difficulty <b>{game.difficulty}/10</b>
              </span>
              <span>
                Hours <b>~{game.hoursToPlat}</b>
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
          </div>
          <ClawMeter
            percent={completion.percent}
            plat={isDone("im-the-best-there-is") || completion.percent >= 100}
          />
        </header>

        {/* ═══ Phase 1: The Run ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">01</span>
            <h2>
              <span className="disp">The Run — story &amp; collectibles</span>
            </h2>
          </div>
          <p className="sec-sum">
            Thirty missions with the collectible guide open and the
            Collectibles + Interact shaders on (Settings → Visuals). Every
            trophy below is pinned to the mission where it happens, in play
            order.
          </p>
          {ACTS.map((act) => (
            <div key={act.id} className={`act ${act.id}`}>
              <p className="act-name">{act.label}</p>
              {act.missions.map((m) => (
                <div key={m.name} className="mission">
                  <p className="m-name">
                    {m.name}
                    {m.where && <span className="where"> — {m.where}</span>}
                  </p>
                  {m.tip && <p className="m-tip">⚡ {m.tip}</p>}
                  {m.trophies.length > 0 && (
                    <div className="m-body panel">
                      {m.trophies.map((id) => row(id))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* ═══ The 102 ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">102</span>
            <h2>
              <span className="disp">The Collectibles</span>
            </h2>
          </div>
          <p className="sec-sum">
            68 Material Crates, 20 Whisky Bottles, 14 Nightmare Doors. They
            carry over into mission replay, so nothing is ever lost.
          </p>
          <div className="cgrid">
            {COLLECT.map((id) => {
              const target = t(id).counter!;
              const val = countOf(id);
              return (
                <div key={id} className={`ccard${val >= target ? " full" : ""}`}>
                  <p className="cnum num">
                    <b>{val}</b>/{target}
                  </p>
                  <p className="clbl">
                    {id === "crate-collector"
                      ? "Material Crates"
                      : id === "full-barrel"
                        ? "Whisky Bottles"
                        : "Nightmare Doors"}
                  </p>
                  <div className={`cbar${val >= target ? " full" : ""}`}>
                    <i style={{ width: `${Math.min(100, (val / target) * 100)}%` }} />
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <Counter
                      value={val}
                      target={target}
                      onCommit={(n) => setValue(`${id}::count`, n)}
                      label={t(id).name}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="total-bar">
            <p className="lbl num">
              <span>All collectibles</span>
              <span>{found} / 102</span>
            </p>
            <div className={`cbar${found >= 102 ? " full" : ""}`}>
              <i style={{ width: `${Math.min(100, (found / 102) * 100)}%` }} />
            </div>
          </div>
          <div className="panel" style={{ marginTop: 14 }}>
            {row("crate-collector", false)}
            {row("but-a-dram")}
            {row("full-barrel", false)}
            {row("pathways-of-the-mind", false)}
            {row("adamantium-armory")}
            {row("secondary-mutations")}
          </div>
        </section>

        {/* ═══ Grind bars ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">∞</span>
            <h2>
              <span className="disp">Keep the claws busy</span>
            </h2>
          </div>
          <p className="sec-sum">
            Counters that fill while you play. Check the in-game trophy
            progress now and then and mirror the numbers here.
          </p>
          <div className="panel">{GRIND.map((id) => row(id))}</div>
        </section>

        {/* ═══ Gate before phase 2 ═══ */}
        <div className="gate">
          <span className="mark">!</span>
          <p>
            <b>Before the credits roll:</b> get at least <b>bronze in all 14
            Nightmare Trials</b>. The hidden 15th trial —
            and REPRESSED MEMORIES with it — will not appear otherwise. One
            of them also needs an <b>Adamantium</b> rank, but any trial will
            do and you can&rsquo;t die on &ldquo;The Man&rdquo;.
          </p>
        </div>

        {/* ═══ Phase 2: Hidden memory ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">02</span>
            <h2>
              <span className="disp">The Hidden Memory</span>
            </h2>
          </div>
          <p className="sec-sum">{game.phases?.[1]?.summary}</p>
          <div className="panel">
            {row("adamantium-dreams")}
            {row("repressed-memories")}
          </div>
        </section>

        {/* ═══ Phase 3: Cleanup ═══ */}
        <section>
          <div className="sec-head">
            <span className="ord">03</span>
            <h2>
              <span className="disp">Cleanup</span>
            </h2>
          </div>
          <p className="sec-sum">{game.phases?.[2]?.summary}</p>
          <div className="panel">{row("ultimate-predator")}</div>
        </section>

        {/* ═══ Platinum ═══ */}
        <div className={`plat-card${isDone("im-the-best-there-is") ? " ready" : ""}`}>
          <TrophyIcon type="platinum" size={26} dim={!isDone("im-the-best-there-is")} />
          <div style={{ flex: 1 }}>
            <span className="tname">I&rsquo;m The Best There Is...</span>
            <p className="tdesc">
              ...and what I do is collect every last trophy. ~20 hours, one
              run, claws out.
            </p>
          </div>
          {check("im-the-best-there-is")}
        </div>

        <footer>
          <p>
            Checkboxes and counters sync to your Trophy Room account;
            Cmd/Ctrl+Z undoes an accidental tick. When the platinum lands,
            the claws go red and the Vault picks it up on its own.
          </p>
        </footer>
      </div>
    </div>
  );
}

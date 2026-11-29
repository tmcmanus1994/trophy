import type { ComponentType } from "react";
import type { GuideProps } from "@/lib/types";
import DefaultGuide from "./_default/Guide";
import DispatchGuide from "./dispatch/Guide";
import DetroitGuide from "./detroit-become-human/Guide";
import LegoBatmanGuide from "./lego-batman-legacy-of-the-dark-knight/Guide";
import DemonSlayerGuide from "./demon-slayer-hinokami-chronicles-2/Guide";
import PragmataGuide from "./pragmata/Guide";
import CyberpunkGuide from "./cyberpunk-2077/Guide";
import WukongGuide from "./black-myth-wukong/Guide";
import NarutoGuide from "./naruto-x-boruto-storm-connections/Guide";
import OnimushaGuide from "./onimusha-way-of-the-sword/Guide";
import WolverineGuide from "./marvels-wolverine/Guide";
import GtaGuide from "./grand-theft-auto-vi/Guide";

/**
 * slug -> custom guide component. A game with no entry here still renders
 * and still tracks progress via the default layout — a custom component
 * is an upgrade, never a prerequisite.
 */
export const guides: Record<string, ComponentType<GuideProps>> = {
  dispatch: DispatchGuide,
  "detroit-become-human": DetroitGuide,
  "lego-batman-legacy-of-the-dark-knight": LegoBatmanGuide,
  "demon-slayer-hinokami-chronicles-2": DemonSlayerGuide,
  pragmata: PragmataGuide,
  "cyberpunk-2077": CyberpunkGuide,
  "black-myth-wukong": WukongGuide,
  "naruto-x-boruto-storm-connections": NarutoGuide,
  "onimusha-way-of-the-sword": OnimushaGuide,
  "marvels-wolverine": WolverineGuide,
  "grand-theft-auto-vi": GtaGuide,
};

export const getGuide = (slug: string): ComponentType<GuideProps> =>
  guides[slug] ?? DefaultGuide;

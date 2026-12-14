import { create } from "zustand";
import { persist } from "zustand/middleware";

export const plans = [
  { name: "Extracteur de Flux", cost: 60, info: "+45 crédits par vague" },
  { name: "Tourelle Mitrailleuse", cost: 80, info: "Tir rapide · portée 7 m" },
  { name: "Rayon Laser", cost: 120, info: "Forte puissance · portée 10 m" },
];
export const pads = [
  [-6, 2.6],
  [0.6, -3.3],
  [2.5, 3],
];
export const count = (wave: number) => 6 + wave * 2;
const initial = {
  credits: 160,
  hp: 100,
  wave: 1,
  slots: [-1, -1, -1],
  phase: "PREP" as "PREP" | "COMBAT",
  selected: -1,
  left: 0,
};
type Game = typeof initial & {
  select: (index: number) => void;
  build: (type: number) => void;
  start: () => void;
  resolve: (hit: boolean) => void;
  reset: () => void;
};
export const useGame = create<Game>()(
  persist(
    (set, get) => ({
      ...initial,
      select: (selected) => {
        if (get().phase === "PREP" && get().hp) set({ selected });
      },
      build: (type) => {
        const { selected, slots, credits, phase } = get();
        if (selected < 0 || phase !== "PREP") return;
        const cost =
          type < 0
            ? -Math.floor(plans[slots[selected]].cost / 2)
            : plans[type].cost;
        if (credits < cost || slots[selected] < 0 === type < 0) return;
        set({
          credits: credits - cost,
          slots: slots.map((v, i) => (i === selected ? type : v)),
          selected: -1,
        });
      },
      start: () => {
        const { phase, wave, hp } = get();
        if (phase === "PREP" && hp)
          set({ phase: "COMBAT", left: count(wave), selected: -1 });
      },
      resolve: (hit) => {
        const s = get();
        if (s.phase !== "COMBAT") return;
        const hp = Math.max(0, s.hp - (hit ? 15 : 0)),
          left = s.left - 1;
        if (!hp) set({ phase: "PREP", hp, left: 0 });
        else if (left) set({ hp, left });
        else
          set({
            hp,
            left,
            phase: "PREP",
            wave: s.wave + 1,
            credits:
              s.credits + 60 + 45 * s.slots.filter((v) => v === 0).length,
          });
      },
      reset: () => set(initial),
    }),
    {
      name: "nexus09-v1",
      partialize: ({ credits, hp, wave, slots }) => ({
        credits,
        hp,
        wave,
        slots,
      }),
    },
  ),
);

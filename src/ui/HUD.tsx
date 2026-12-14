import { useState } from "react";
import { plans, useGame } from "../store/gameStore";
import { input } from "../scene/shared";
import { unlock, tone } from "../audio";
export function HUD() {
  const {
    hp,
    credits,
    phase,
    wave,
    selected,
    slots,
    left,
    select,
    build,
    start,
    reset,
  } = useGame();
  const [sound, setSound] = useState(true);
  const prep = phase === "PREP",
    kind = slots[selected];
  return (
    <main onPointerDown={unlock}>
      <header>
        <strong>
          <i>///</i> NEXUS <b>09</b>
        </strong>
        <div className="phase">
          VAGUE {String(wave).padStart(2, "0")}{" "}
          <span className={prep ? "" : "danger"}>
            {prep ? "Préparation" : left + " hostiles"}
          </span>
        </div>
        <div className="cash">
          ⬡ {credits} <small>CR</small>{" "}
          <button
            aria-label="Son"
            onClick={() => {
              input.sound = !sound;
              setSound(!sound);
              tone(720);
            }}
          >
            {sound ? "SON ON" : "SON OFF"}
          </button>
        </div>
      </header>
      {selected >= 0 && (
        <section>
          <button className="close" onClick={() => select(-1)}>
            ×
          </button>
          <small>SOCLE / 0{selected + 1}</small>
          <h2>{kind < 0 ? "Construire" : plans[kind].name}</h2>
          {kind < 0 ? (
            plans.map((p, i) => (
              <button
                key={i}
                disabled={credits < p.cost}
                onClick={() => {
                  build(i);
                  tone(420, 0.18, 2);
                }}
              >
                <b>{p.cost} CR</b>
                {p.name}
                <small>{p.info}</small>
              </button>
            ))
          ) : (
            <button onClick={() => build(-1)}>
              Recycler <b>+{plans[kind].cost / 2} CR</b>
            </button>
          )}
        </section>
      )}
      {!hp && (
        <aside>
          <h2>Réacteur détruit</h2>Vague {wave}
          <button onClick={reset}>Recommencer</button>
        </aside>
      )}
      <footer>
        <div className="health">
          RÉACTEUR <b>{hp} / 100</b>
          <div>
            <div
              style={{
                width: hp + "%",
                background: hp <= 30 ? "#ff003c" : "#00f0ff",
              }}
            />
          </div>
        </div>
        <div className="help">
          {prep
            ? "Cliquez sur un socle pour construire"
            : "Défendez le réacteur"}
          <small>
            ZQSD / WASD　·　CLIC GAUCHE Tir　·　ESPACE Dash · Molette Zoom · R
            Vue
          </small>
        </div>
        <button
          className="launch"
          disabled={!prep || !hp}
          onClick={() => {
            start();
            tone(170, 0.3, 1);
          }}
        >
          {prep ? "Lancer la vague　»" : "Combat en cours"}
        </button>
      </footer>
    </main>
  );
}

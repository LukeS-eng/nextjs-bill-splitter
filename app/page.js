// page.js is the home page ("/") of the app.
// "use client" tells Next.js this page runs in the browser,
// which we need because it reacts to what the user types.
"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import NavBar from "./NavBar";
import SaveButton from "./SaveButton";
import { ANIMALS } from "./animals";
import { formatCents } from "../lib/money";

// How long to wait after the user stops typing before the lizard comes up.
const TYPING_PAUSE_MS = 600;

// Tip choices shown as buttons.
const TIP_OPTIONS = [0, 10, 15, 18, 20];

// Turn a number the user typed (like "45.50") into hundredths (4550).
// We use it for dollars -> cents and for a custom tip percent
// ("12.5" -> 1250 hundredths of a percent), so all math uses whole numbers.
// Returns null if the text isn't a number with at most 2 decimal places.
function toHundredths(text) {
  const trimmed = text.trim();
  // Allow digits, with an optional dot and up to 2 decimal places.
  if (!/^\d+(\.\d{0,2})?$/.test(trimmed) && !/^\.\d{1,2}$/.test(trimmed)) {
    return null;
  }
  const [wholePart, decimalPart = ""] = trimmed.split(".");
  const cents = Number(wholePart || "0") * 100 + Number(decimalPart.padEnd(2, "0"));
  return cents;
}

export default function Home() {
  // Each piece of state holds one thing the user entered.
  const [billText, setBillText] = useState("");
  // tipChoice is either a preset number (like 15) or the word "custom".
  const [tipChoice, setTipChoice] = useState(15);
  const [customTipText, setCustomTipText] = useState("");
  const [peopleText, setPeopleText] = useState("2");
  const [animalId, setAnimalId] = useState("lizard");

  // When the page loads, use the animal the user picked last time (if any).
  useEffect(() => {
    const saved = localStorage.getItem("animal");
    if (ANIMALS.some((animal) => animal.id === saved)) {
      setAnimalId(saved);
    }
  }, []);

  function pickAnimal(id) {
    setAnimalId(id);
    localStorage.setItem("animal", id); // remember it for next time
  }

  const animal = ANIMALS.find((a) => a.id === animalId);

  // --- Check the inputs and build a list of helpful messages ---
  const errors = [];

  const billCents = toHundredths(billText);
  if (billText.trim() === "") {
    errors.push("Enter the bill total to get started.");
  } else if (billCents === null) {
    errors.push("Bill total must be a dollar amount, like 42 or 42.50 (no more than 2 decimal places).");
  } else if (billCents === 0) {
    errors.push("Bill total must be more than $0.00.");
  }

  // Work out the tip in hundredths of a percent (15% -> 1500, 12.5% -> 1250).
  let tipHundredths;
  if (tipChoice === "custom") {
    tipHundredths = toHundredths(customTipText);
    if (customTipText.trim() === "") {
      errors.push("Enter a custom tip percentage.");
    } else if (tipHundredths === null) {
      errors.push("Custom tip must be a number, like 12 or 12.5 (no more than 2 decimal places).");
    } else if (tipHundredths > 10000) {
      errors.push("Custom tip can be at most 100%.");
    }
  } else {
    tipHundredths = tipChoice * 100;
  }
  // The tip as people read it, e.g. "12.5%".
  const tipLabel = tipHundredths === null ? "" : tipHundredths / 100 + "%";

  const people = Number(peopleText);
  if (peopleText.trim() === "") {
    errors.push("Enter how many people are splitting the bill.");
  } else if (!Number.isInteger(people) || people < 1) {
    errors.push("Number of people must be a whole number of 1 or more.");
  } else if (people > 100) {
    errors.push("Number of people can be at most 100.");
  }

  // --- Do the money math in whole cents (no rounding errors) ---
  let result = null;
  if (errors.length === 0) {
    // Tip = bill x percent. Dividing by 10000 undoes the two "x100"s
    // (cents and hundredths of a percent). Rounded to the nearest cent.
    const tipCents = Math.round((billCents * tipHundredths) / 10000);
    const totalCents = billCents + tipCents;

    // Split the total evenly. If it doesn't divide perfectly,
    // some people pay 1 cent more so the shares add up exactly.
    const baseShare = Math.floor(totalCents / people);
    const extraCents = totalCents % people; // how many people pay 1 cent more

    result = { tipCents, totalCents, baseShare, extraCents };
  }

  // A short "fingerprint" of the current answer. It changes whenever any
  // number changes, and is null when the inputs aren't valid.
  const resultKey = result
    ? [result.tipCents, result.totalCents, result.baseShare, result.extraCents, tipLabel, people].join("|")
    : null;

  // "shown" is the answer the lizard is currently showing. It only updates
  // after the user pauses typing, so the lizard doesn't pop up on every keystroke.
  const [shown, setShown] = useState(null);
  useEffect(() => {
    if (resultKey === null) {
      setShown(null);
      return;
    }
    const timer = setTimeout(() => {
      setShown({
        key: resultKey,
        tipLabel,
        tipText: formatCents(result.tipCents),
        totalText: formatCents(result.totalCents),
        eachText: formatCents(result.baseShare),
        extraCents: result.extraCents,
        extraText: formatCents(result.baseShare + 1),
        people,
        // The exact numbers, in cents, for saving to the database.
        split: {
          billCents,
          tipPercent: tipHundredths / 100,
          tipCents: result.tipCents,
          totalCents: result.totalCents,
          people,
          eachCents: result.baseShare,
        },
      });
    }, TYPING_PAUSE_MS);
    // If the user types again before the pause is over, cancel and start over.
    return () => clearTimeout(timer);
    // Only re-run when the answer changes (resultKey includes every value used above).
  }, [resultKey]);

  // True while the user is still changing numbers (the lizard ducks down).
  const waiting = shown === null || shown.key !== resultKey;

  return (
    <main className="container">
      <div className="header">
        <h1>Bill Splitter</h1>
        <ThemeToggle />
      </div>
      <NavBar />
      <p className="subtitle">Enter the bill, pick a tip, and see what everyone owes.</p>

      <label htmlFor="bill">Bill total ($)</label>
      <input
        id="bill"
        type="text"
        inputMode="decimal"
        placeholder="e.g. 84.60"
        value={billText}
        onChange={(e) => setBillText(e.target.value)}
      />

      <span className="label">Tip</span>
      <div className="tip-buttons">
        {TIP_OPTIONS.map((percent) => (
          <button
            key={percent}
            type="button"
            className={percent === tipChoice ? "tip selected" : "tip"}
            onClick={() => setTipChoice(percent)}
          >
            {percent}%
          </button>
        ))}
        <button
          type="button"
          className={tipChoice === "custom" ? "tip custom selected" : "tip custom"}
          onClick={() => setTipChoice("custom")}
        >
          Custom
        </button>
      </div>

      {/* The custom tip box only shows up after clicking "Custom" */}
      {tipChoice === "custom" && (
        <div className="custom-tip">
          <label htmlFor="custom-tip">Custom tip (%)</label>
          <input
            id="custom-tip"
            type="text"
            inputMode="decimal"
            placeholder="e.g. 12.5"
            value={customTipText}
            onChange={(e) => setCustomTipText(e.target.value)}
            autoFocus
          />
        </div>
      )}

      <label htmlFor="people">Number of people</label>
      <input
        id="people"
        type="number"
        min="1"
        step="1"
        value={peopleText}
        onChange={(e) => setPeopleText(e.target.value)}
      />

      <span className="label">Pick an animal to reveal the total</span>
      <div className="animal-buttons">
        {ANIMALS.map((a) => (
          <button
            key={a.id}
            type="button"
            className={a.id === animalId ? "animal-button selected" : "animal-button"}
            onClick={() => pickAnimal(a.id)}
            aria-pressed={a.id === animalId}
          >
            <span className="animal-emoji" aria-hidden="true">
              {a.emoji}
            </span>
            {a.name}
          </button>
        ))}
      </div>
      <p className="animal-power">{animal.power}</p>

      {/* Show messages if something is wrong, otherwise show the results */}
      {errors.length > 0 ? (
        <ul className="messages" role="alert">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : (
        <section className={waiting ? "results waiting" : "results"}>
          {shown === null ? (
            <p className="note thinking">
              The {animal.name.toLowerCase()} is getting ready…
            </p>
          ) : (
            // "key" makes React start a brand-new scene (and replay the
            // animation) every time the answer or the animal changes.
            <div key={shown.key + animal.id}>
              <animal.Scene eachText={shown.eachText} totalText={shown.totalText} tipLabel={shown.tipLabel} />

              {/* The plain-text summary fades in after the fog is wiped away */}
              <div className="details" aria-live="polite">
                <div className="row">
                  <span>Tip ({shown.tipLabel})</span>
                  <span>{shown.tipText}</span>
                </div>
                <div className="row">
                  <span>Total with tip</span>
                  <span>{shown.totalText}</span>
                </div>
                <div className="row share">
                  <span>Each person pays</span>
                  <span>{shown.eachText}</span>
                </div>
                {shown.extraCents > 0 && (
                  <p className="note">
                    The total doesn&apos;t split evenly, so {shown.extraCents} of the {shown.people} people{" "}
                    {shown.extraCents === 1 ? "pays" : "pay"} {shown.extraText} instead.
                  </p>
                )}
                <SaveButton split={{ ...shown.split, animal: animal.id }} />
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}

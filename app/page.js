// page.js is the home page ("/") of the app.
// "use client" tells Next.js this page runs in the browser,
// which we need because it reacts to what the user types.
"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

// Tip choices shown as buttons.
const TIP_OPTIONS = [0, 10, 15, 18, 20];

// Turn a whole number of cents into a dollar string, e.g. 1234 -> "$12.34".
function formatCents(cents) {
  const dollars = Math.floor(cents / 100);
  const leftover = String(cents % 100).padStart(2, "0");
  return "$" + dollars.toLocaleString("en-US") + "." + leftover;
}

// Turn what the user typed (like "45.50") into whole cents (4550).
// Returns null if the text is not a valid dollar amount.
function dollarsToCents(text) {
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
  const [tipPercent, setTipPercent] = useState(15);
  const [peopleText, setPeopleText] = useState("2");

  // --- Check the inputs and build a list of helpful messages ---
  const errors = [];

  const billCents = dollarsToCents(billText);
  if (billText.trim() === "") {
    errors.push("Enter the bill total to get started.");
  } else if (billCents === null) {
    errors.push("Bill total must be a dollar amount, like 42 or 42.50 (no more than 2 decimal places).");
  } else if (billCents === 0) {
    errors.push("Bill total must be more than $0.00.");
  }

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
    // Tip is rounded to the nearest cent.
    const tipCents = Math.round((billCents * tipPercent) / 100);
    const totalCents = billCents + tipCents;

    // Split the total evenly. If it doesn't divide perfectly,
    // some people pay 1 cent more so the shares add up exactly.
    const baseShare = Math.floor(totalCents / people);
    const extraCents = totalCents % people; // how many people pay 1 cent more

    result = { tipCents, totalCents, baseShare, extraCents };
  }

  return (
    <main className="container">
      <div className="header">
        <h1>Bill Splitter</h1>
        <ThemeToggle />
      </div>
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
            className={percent === tipPercent ? "tip selected" : "tip"}
            onClick={() => setTipPercent(percent)}
          >
            {percent}%
          </button>
        ))}
      </div>

      <label htmlFor="people">Number of people</label>
      <input
        id="people"
        type="number"
        min="1"
        step="1"
        value={peopleText}
        onChange={(e) => setPeopleText(e.target.value)}
      />

      {/* Show messages if something is wrong, otherwise show the results */}
      {errors.length > 0 ? (
        <ul className="messages" role="alert">
          {errors.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : (
        <section className="results">
          <div className="row">
            <span>Tip ({tipPercent}%)</span>
            <span>{formatCents(result.tipCents)}</span>
          </div>
          <div className="row">
            <span>Total with tip</span>
            <span>{formatCents(result.totalCents)}</span>
          </div>
          <div className="row share">
            <span>Each person pays</span>
            <span>{formatCents(result.baseShare)}</span>
          </div>
          {result.extraCents > 0 && (
            <p className="note">
              The total doesn&apos;t split evenly, so {result.extraCents} of the {people} people{" "}
              {result.extraCents === 1 ? "pays" : "pay"} {formatCents(result.baseShare + 1)} instead.
            </p>
          )}
        </section>
      )}
    </main>
  );
}

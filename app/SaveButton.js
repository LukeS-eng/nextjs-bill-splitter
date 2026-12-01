// SaveButton.js saves the current split to the database (Supabase).
// If nobody is logged in, it shows a "Log in to save" link instead.
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase, useUser } from "../lib/supabase";

export default function SaveButton({ split }) {
  const user = useUser();
  // "idle" -> "saving" -> "saved" (or "error")
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  if (!supabase || user === undefined) return null; // not connected yet, or still checking
  if (user === null) {
    return (
      <p className="note save-row">
        <Link href="/login">Log in</Link> to save this split to your history.
      </p>
    );
  }

  async function save() {
    setStatus("saving");
    // Add one row to the "splits" table. Supabase fills in user_id and created_at.
    const { error } = await supabase.from("splits").insert({
      bill_cents: split.billCents,
      tip_percent: split.tipPercent,
      tip_cents: split.tipCents,
      total_cents: split.totalCents,
      people: split.people,
      each_cents: split.eachCents,
      animal: split.animal,
    });
    if (error) {
      setError(error.message);
      setStatus("error");
    } else {
      setStatus("saved");
    }
  }

  return (
    <div className="save-row">
      <button
        type="button"
        className="primary-button"
        onClick={save}
        disabled={status === "saving" || status === "saved"}
      >
        {status === "saving" ? "Saving…" : status === "saved" ? "Saved ✓" : "Save"}
      </button>
      {status === "saved" && (
        <span className="note">
          Added to your <Link href="/history">history</Link>.
        </span>
      )}
      {status === "error" && (
        <span className="messages" role="alert">
          Couldn&apos;t save: {error}
        </span>
      )}
    </div>
  );
}

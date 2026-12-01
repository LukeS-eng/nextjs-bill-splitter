// history/page.js is the "/history" page: a list of the splits you saved,
// newest first, with a button to delete each one.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ThemeToggle from "../ThemeToggle";
import NavBar from "../NavBar";
import { supabase, useUser } from "../../lib/supabase";
import { formatCents } from "../../lib/money";
import { ANIMALS } from "../animals";

export default function HistoryPage() {
  const user = useUser();
  const [splits, setSplits] = useState(null); // null = still loading
  const [error, setError] = useState("");

  // Load this user's splits from the database once we know who they are.
  useEffect(() => {
    if (!user) return;
    supabase
      .from("splits")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setSplits(data);
      });
  }, [user]);

  async function deleteSplit(id) {
    const { error } = await supabase.from("splits").delete().eq("id", id);
    if (error) setError(error.message);
    else setSplits(splits.filter((split) => split.id !== id)); // remove it from the list
  }

  let content;
  if (!supabase) {
    content = (
      <p className="messages">
        Supabase isn&apos;t connected yet. Add your Supabase URL and key to the .env.local file, then restart the
        app.
      </p>
    );
  } else if (user === undefined) {
    content = <p className="note">Checking who&apos;s logged in…</p>;
  } else if (user === null) {
    content = (
      <p className="note">
        <Link href="/login">Log in</Link> to see your saved splits.
      </p>
    );
  } else if (error) {
    content = (
      <p className="messages" role="alert">
        Couldn&apos;t load your history: {error}
      </p>
    );
  } else if (splits === null) {
    content = <p className="note">Loading your splits…</p>;
  } else if (splits.length === 0) {
    content = (
      <p className="note">
        No saved splits yet. Go to <Link href="/">Split</Link>, enter a bill, and press Save.
      </p>
    );
  } else {
    content = (
      <ul className="history-list">
        {splits.map((split) => {
          const animal = ANIMALS.find((a) => a.id === split.animal);
          return (
            <li key={split.id} className="history-item">
              <div className="history-top">
                <span className="history-date">
                  {animal ? animal.emoji + " " : ""}
                  {new Date(split.created_at).toLocaleString()}
                </span>
                <button type="button" className="link-button" onClick={() => deleteSplit(split.id)}>
                  Delete
                </button>
              </div>
              <div className="history-each">{formatCents(split.each_cents)} each</div>
              <div className="note">
                Bill {formatCents(split.bill_cents)} + {Number(split.tip_percent)}% tip (
                {formatCents(split.tip_cents)}) = {formatCents(split.total_cents)}, split {split.people} ways
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <main className="container">
      <div className="header">
        <h1>History</h1>
        <ThemeToggle />
      </div>
      <NavBar />
      {content}
    </main>
  );
}

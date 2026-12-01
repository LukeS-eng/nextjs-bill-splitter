// login/page.js is the "/login" page: log in or create an account
// with an email and password (no email confirmation needed).
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ThemeToggle from "../ThemeToggle";
import NavBar from "../NavBar";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  // mode is "login" or "signup", depending on which button was pressed.
  async function handleSubmit(event, mode) {
    event.preventDefault(); // stop the browser from reloading the page
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Enter your email and a password.");
      return;
    }
    if (mode === "signup" && password.length < 6) {
      setMessage("Passwords must be at least 6 characters.");
      return;
    }

    setBusy(true);
    const { data, error } =
      mode === "signup"
        ? await supabase.auth.signUp({ email: email.trim(), password })
        : await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);

    if (error) {
      setMessage(error.message);
      return;
    }
    // No session means Supabase still wants an email confirmation.
    if (!data.session) {
      setMessage('Account created, but Supabase is asking for email confirmation. Turn off "Confirm email" in Supabase, then log in.');
      return;
    }
    router.push("/"); // logged in: go back to the bill splitter
  }

  return (
    <main className="container">
      <div className="header">
        <h1>Log in</h1>
        <ThemeToggle />
      </div>
      <NavBar />

      {!supabase ? (
        <p className="messages">
          Supabase isn&apos;t connected yet. Add your Supabase URL and key to the .env.local file, then restart
          the app.
        </p>
      ) : (
        <form onSubmit={(e) => handleSubmit(e, "login")}>
          <p className="subtitle">Log in to save your splits and see your history.</p>

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {message && (
            <p className="messages" role="alert">
              {message}
            </p>
          )}

          <div className="form-buttons">
            <button type="submit" className="primary-button" disabled={busy}>
              Log in
            </button>
            <button
              type="button"
              className="secondary-button"
              disabled={busy}
              onClick={(e) => handleSubmit(e, "signup")}
            >
              Create account
            </button>
          </div>
        </form>
      )}
    </main>
  );
}

// supabase.js connects the app to your Supabase database.
// The URL and key come from the .env.local file (on your Mac) or from
// Vercel's Environment Variables (on the live site). They are never in the code.
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// If the URL or key is missing, supabase is null and the app shows a
// "not connected yet" message instead of crashing.
export const supabase = url && key ? createClient(url, key) : null;

// useUser() tells a page who is logged in.
//   undefined = still checking, null = nobody logged in, otherwise the user.
export function useUser() {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    if (!supabase) {
      setUser(null);
      return;
    }
    // Check right away...
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    // ...and update whenever someone logs in or out.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return user;
}

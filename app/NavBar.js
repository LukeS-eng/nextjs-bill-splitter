// NavBar.js is the row of links at the top of every page:
// Split · History, and Log in / Log out on the right.
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase, useUser } from "../lib/supabase";

export default function NavBar() {
  const user = useUser();
  const pathname = usePathname(); // which page we're on, e.g. "/history"
  const router = useRouter();

  async function logOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <nav className="nav">
      <div className="nav-links">
        <Link href="/" className={pathname === "/" ? "active" : ""}>
          Split
        </Link>
        <Link href="/history" className={pathname === "/history" ? "active" : ""}>
          History
        </Link>
      </div>
      <div className="nav-user">
        {user === undefined ? null : user ? (
          <>
            <span className="nav-email">{user.email}</span>
            <button type="button" className="link-button" onClick={logOut}>
              Log out
            </button>
          </>
        ) : (
          <Link href="/login" className={pathname === "/login" ? "active" : ""}>
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}

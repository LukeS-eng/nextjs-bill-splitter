// layout.js wraps every page in the app.
// Next.js (App Router) requires a root layout with <html> and <body> tags.
import Script from "next/script";
import "./globals.css";

// The text shown in the browser tab.
export const metadata = {
  title: "Bill Splitter",
  description: "Split a bill and tip between friends",
};

// This tiny script runs before the page is drawn. If the user saved a
// theme earlier, it applies it right away so the page doesn't flash
// the wrong colors. With no saved choice, the CSS follows the system setting.
const applySavedTheme = `
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
  } catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the script above may add data-theme to <html>
    // before React loads, and that's expected.
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* "beforeInteractive" makes Next.js run this before the page is drawn */}
        <Script id="apply-saved-theme" strategy="beforeInteractive">
          {applySavedTheme}
        </Script>
        {children}
      </body>
    </html>
  );
}

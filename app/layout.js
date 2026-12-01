// layout.js wraps every page in the app.
// Next.js (App Router) requires a root layout with <html> and <body> tags.
import "./globals.css";

// The text shown in the browser tab.
export const metadata = {
  title: "Bill Splitter",
  description: "Split a bill and tip between friends",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

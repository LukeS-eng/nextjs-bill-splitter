// money.js: helpers for showing money, shared by the Split and History pages.

// Turn a whole number of cents into a dollar string, e.g. 1234 -> "$12.34".
export function formatCents(cents) {
  const dollars = Math.floor(cents / 100);
  const leftover = String(cents % 100).padStart(2, "0");
  return "$" + dollars.toLocaleString("en-US") + "." + leftover;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    // Frontmatter dates are calendar dates (YYYY-MM-DD), which JS parses as
    // UTC midnight. Format in UTC so they don't render a day early in US time.
    timeZone: "UTC",
  });
}

/** Date and time in Sydney, for dashboard lists */
export const when = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString("en-AU", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Australia/Sydney" }) : "Never";

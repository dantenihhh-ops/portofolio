const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

export function formatDateTimeID(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = String(date.getDate()).padStart(2, "0");
  const month = MONTHS_ID[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day} ${month} ${year}, ${hours}:${minutes} WIB`;
}

export function formatDateID(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = String(date.getDate()).padStart(2, "0");
  const month = MONTHS_ID[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function formatYearMonthID(ym: string): string {
  const [year, monthStr] = ym.split("-");
  const monthIndex = Number(monthStr) - 1;
  if (!year || Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return ym;
  }
  return `${MONTHS_ID[monthIndex]} ${year}`;
}

export function formatPeriodID(start: string, end: string | null): string {
  const startLabel = formatYearMonthID(start);
  const endLabel = end ? formatYearMonthID(end) : "Sekarang";
  return `${startLabel} — ${endLabel}`;
}

export function getStartYear(start: string): string {
  return start.split("-")[0] ?? start;
}

export function formatDeltaShort(delta: number): string {
  if (delta > 0) return `+${delta}%`;
  if (delta < 0) return `−${Math.abs(delta)}%`;
  return "0%";
}

export function formatDeltaWords(delta: number): string {
  if (delta > 0) return `naik ${delta}%`;
  if (delta < 0) return `turun ${Math.abs(delta)}%`;
  return "stabil";
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "SK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

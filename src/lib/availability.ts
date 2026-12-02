export const ICAL_ENV_BY_SLUG: Record<string, string> = {
  "apto-tupi-pe-na-areia": "AIRBNB_ICAL_APTO_TUPI_PE_NA_AREIA",
  "apto-aviacao-familia": "AIRBNB_ICAL_APTO_AVIACAO_FAMILIA",
};

export interface BlockedRange {
  start: string;
  end: string;
}

export interface PropertyAvailability {
  slug: string;
  synced: boolean;
  reason?: string;
  blockedRanges: BlockedRange[];
  blockedNights: string[];
  updatedAt: string | null;
}

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function formatCompactDate(raw: string): string {
  return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
}

function isoToUtcMs(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const ms = Date.UTC(year, month - 1, day);
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return ms;
}

function utcMsToIso(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** Mescla intervalos sobrepostos ou adjacentes ordenados por data de início. */
function mergeRanges(ranges: BlockedRange[]): BlockedRange[] {
  if (ranges.length === 0) return [];
  const sorted = [...ranges].sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  const merged: BlockedRange[] = [{ ...sorted[0] }];
  for (let i = 1; i < sorted.length; i += 1) {
    const current = sorted[i];
    const last = merged[merged.length - 1];
    if (current.start <= last.end) {
      if (current.end > last.end) {
        last.end = current.end;
      }
    } else {
      merged.push({ ...current });
    }
  }
  return merged;
}

/** Extrai intervalos bloqueados [start, end) a partir de um feed iCalendar (.ics). */
export function parseIcsBlockedRanges(icsText: string): BlockedRange[] {
  const unfolded = icsText.replace(/\r?\n[ \t]/g, "");
  const eventMatches = unfolded.matchAll(/BEGIN:VEVENT([\s\S]*?)END:VEVENT/g);
  const ranges: BlockedRange[] = [];

  for (const match of eventMatches) {
    const block = match[1];
    const startMatch = /^DTSTART(?:;[^:]*)?:(\d{8})/m.exec(block);
    const endMatch = /^DTEND(?:;[^:]*)?:(\d{8})/m.exec(block);
    if (!startMatch || !endMatch) continue;

    const start = formatCompactDate(startMatch[1]);
    const end = formatCompactDate(endMatch[1]);
    if (isoToUtcMs(start) === null || isoToUtcMs(end) === null) continue;
    if (end <= start) continue;

    ranges.push({ start, end });
  }

  return mergeRanges(ranges);
}

/** Expande intervalos [start, end) em noites individuais YYYY-MM-DD dentro da janela configurada. */
export function expandBlockedNights(
  ranges: BlockedRange[],
  minIso?: string,
  maxIso?: string
): string[] {
  const nowMs = Date.now();
  const defaultMin = utcMsToIso(nowMs - 2 * ONE_DAY_MS);
  const defaultMax = utcMsToIso(nowMs + 540 * ONE_DAY_MS);
  const minBound = minIso ?? defaultMin;
  const maxBound = maxIso ?? defaultMax;

  const minBoundMs = isoToUtcMs(minBound);
  const maxBoundMs = isoToUtcMs(maxBound);
  if (minBoundMs === null || maxBoundMs === null) return [];

  const nights = new Set<string>();
  for (const range of ranges) {
    const startMs = isoToUtcMs(range.start);
    const endMs = isoToUtcMs(range.end);
    if (startMs === null || endMs === null || endMs <= startMs) continue;

    const clampedStart = Math.max(startMs, minBoundMs);
    const clampedEnd = Math.min(endMs, maxBoundMs + ONE_DAY_MS);
    for (let cursor = clampedStart; cursor < clampedEnd; cursor += ONE_DAY_MS) {
      nights.add(utcMsToIso(cursor));
    }
  }

  return Array.from(nights).sort();
}

/** Verifica se qualquer noite entre checkIn (inclusivo) e checkOut (exclusivo) está bloqueada. */
export function hasBlockedConflict(
  checkIn: string,
  checkOut: string,
  blockedSet: ReadonlySet<string>
): boolean {
  if (!checkIn || !checkOut || checkOut <= checkIn || blockedSet.size === 0) return false;
  const startMs = isoToUtcMs(checkIn);
  const endMs = isoToUtcMs(checkOut);
  if (startMs === null || endMs === null || endMs <= startMs) return false;

  for (let cursor = startMs; cursor < endMs; cursor += ONE_DAY_MS) {
    if (blockedSet.has(utcMsToIso(cursor))) {
      return true;
    }
  }
  return false;
}

/** Busca e consolida disponibilidade iCal para um imóvel a partir das variáveis de ambiente. */
export async function fetchPropertyAvailability(slug: string): Promise<PropertyAvailability> {
  const envKey = ICAL_ENV_BY_SLUG[slug];
  const rawEnv = envKey ? process.env[envKey] : undefined;
  const urls = (rawEnv ?? "")
    .split(",")
    .map((u) => u.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);

  if (urls.length === 0) {
    return {
      slug,
      synced: false,
      reason: "env_missing",
      blockedRanges: [],
      blockedNights: [],
      updatedAt: null,
    };
  }

  type FeedAttempt = { ok: true; ranges: BlockedRange[] } | { ok: false; reason: string };

  const results: FeedAttempt[] = await Promise.all(
    urls.map(async (url): Promise<FeedAttempt> => {
      try {
        const res = await fetch(url, {
          next: { revalidate: 900 },
          signal: AbortSignal.timeout(8000),
          headers: {
            Accept: "text/calendar, text/plain, */*",
            "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
            "User-Agent": "Mozilla/5.0 (compatible; CalendarSync/1.0)",
          },
        });
        if (!res.ok) return { ok: false, reason: `http_${res.status}` };
        const text = await res.text();
        if (!text.includes("BEGIN:VCALENDAR")) return { ok: false, reason: "invalid_ics" };
        return { ok: true, ranges: parseIcsBlockedRanges(text) };
      } catch {
        return { ok: false, reason: "network_error" };
      }
    })
  );

  const successfulFeeds = results
    .filter((item): item is { ok: true; ranges: BlockedRange[] } => item.ok)
    .map((item) => item.ranges);

  if (successfulFeeds.length === 0) {
    const firstFailure = results.find(
      (item): item is { ok: false; reason: string } => !item.ok
    );
    return {
      slug,
      synced: false,
      reason: firstFailure?.reason ?? "fetch_failed",
      blockedRanges: [],
      blockedNights: [],
      updatedAt: null,
    };
  }

  const merged = mergeRanges(successfulFeeds.flat());
  const blockedNights = expandBlockedNights(merged);

  return {
    slug,
    synced: true,
    reason: "ok",
    blockedRanges: merged,
    blockedNights,
    updatedAt: new Date().toISOString(),
  };
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { hasBlockedConflict } from "@/lib/availability";

interface DateRangeCalendarProps {
  checkIn: string;
  checkOut: string;
  minNights: number;
  blockedNights?: string[];
  synced?: boolean;
  loadingAvailability?: boolean;
  compact?: boolean;
  onClose?: () => void;
  onChangeRange: (nextCheckIn: string, nextCheckOut: string) => void;
}

const MONTH_NAMES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function toIso(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function addMonths(year: number, monthIndex: number, offset: number) {
  const total = year * 12 + monthIndex + offset;
  return { year: Math.floor(total / 12), monthIndex: total % 12 };
}

/** Calendario interativo em PT-BR com 2 meses no desktop e selecao de intervalo sincronizada. */
export function DateRangeCalendar({
  checkIn,
  checkOut,
  minNights,
  blockedNights,
  synced = false,
  loadingAvailability = false,
  compact = false,
  onClose,
  onChangeRange,
}: DateRangeCalendarProps) {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [todayIso, setTodayIso] = useState("2026-12-01");
  const blockedSet = useMemo(() => new Set(blockedNights ?? []), [blockedNights]);

  useEffect(() => {
    const now = new Date();
    const iso = toIso(now.getFullYear(), now.getMonth(), now.getDate());
    setTodayIso(iso);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
  }, []);

  function handleDayClick(iso: string) {
    if (todayIso && iso < todayIso) return;
    if (!checkIn || (checkIn && checkOut)) {
      if (blockedSet.has(iso)) return;
      onChangeRange(iso, "");
      return;
    }
    if (iso <= checkIn) {
      if (blockedSet.has(iso)) return;
      onChangeRange(iso, "");
      return;
    }
    if (!hasBlockedConflict(checkIn, iso, blockedSet)) {
      onChangeRange(checkIn, iso);
      return;
    }
    if (!blockedSet.has(iso)) {
      onChangeRange(iso, "");
    }
  }

  const firstMonth = { year: viewYear, monthIndex: viewMonth };
  const secondMonth = addMonths(viewYear, viewMonth, 1);
  const visibleMonths = compact ? [firstMonth] : [firstMonth, secondMonth];
  const dayHeightClass = compact ? "h-9" : "h-10";
  const navBtnSizeClass = compact ? "h-9 w-9" : "h-10 w-10";

  return (
    <div
      className={
        compact
          ? "rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper)] p-4"
          : "rounded-[var(--radius-lg)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] p-6"
      }
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            const prev = addMonths(viewYear, viewMonth, -1);
            setViewYear(prev.year);
            setViewMonth(prev.monthIndex);
          }}
          aria-label="Mês anterior"
          className={`inline-flex ${navBtnSizeClass} cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule)] text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <p className="text-center text-xs font-medium text-[var(--color-muted)]">
          Estadia mínima padrão: {minNights} {minNights === 1 ? "diária" : "diárias"}
        </p>

        <button
          type="button"
          onClick={() => {
            const next = addMonths(viewYear, viewMonth, 1);
            setViewYear(next.year);
            setViewMonth(next.monthIndex);
          }}
          aria-label="Próximo mês"
          className={`inline-flex ${navBtnSizeClass} cursor-pointer items-center justify-center rounded-full border border-[var(--color-rule)] text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className={compact ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 gap-8 md:grid-cols-2"}>
        {visibleMonths.map(({ year, monthIndex }, idx) => {
          const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
          const startWeekday = new Date(year, monthIndex, 1).getDay();
          const cells: (number | null)[] = [
            ...Array.from({ length: startWeekday }, () => null),
            ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
          ];

          return (
            <div key={`${year}-${monthIndex}`} className={!compact && idx === 1 ? "hidden md:block" : ""}>
              <h3 className="mb-3 text-center font-display text-base font-medium text-[var(--color-ink)]">
                {MONTH_NAMES[monthIndex]} {year}
              </h3>

              <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-[var(--color-muted)]">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="py-1">
                    {w}
                  </span>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1">
                {cells.map((day, cellIdx) => {
                  if (!day) return <span key={`empty-${cellIdx}`} className={dayHeightClass} />;
                  const iso = toIso(year, monthIndex, day);
                  const isPast = todayIso ? iso < todayIso : false;
                  const isBlockedNight = blockedSet.has(iso);
                  const canUseAsCheckout = Boolean(
                    checkIn && !checkOut && iso > checkIn && !hasBlockedConflict(checkIn, iso, blockedSet)
                  );
                  const isDisabled = isPast || (isBlockedNight && !canUseAsCheckout);
                  const isStart = iso === checkIn;
                  const isEnd = iso === checkOut;
                  const isInRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);

                  let cellClass =
                    `${dayHeightClass} w-full rounded-[var(--radius-sm)] text-sm font-medium tabular-nums transition-colors duration-[var(--dur-micro)] `;
                  if (isPast) {
                    cellClass += "cursor-not-allowed text-[var(--color-muted)]/40 line-through";
                  } else if (isDisabled) {
                    cellClass +=
                      "cursor-not-allowed bg-[var(--color-paper-3)]/70 text-[var(--color-muted)]/50 line-through";
                  } else if (isStart || isEnd) {
                    cellClass += "cursor-pointer bg-[var(--color-accent)] font-semibold text-[var(--color-accent-ink)]";
                  } else if (isInRange) {
                    cellClass += "cursor-pointer bg-[var(--color-brand-cyan-soft)] text-[var(--color-ink)]";
                  } else {
                    cellClass +=
                      "cursor-pointer text-[var(--color-ink)] hover:bg-[var(--color-paper-3)]";
                  }

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleDayClick(iso)}
                      aria-label={`${day} de ${MONTH_NAMES[monthIndex]} de ${year}${
                        isDisabled && !isPast ? " (indisponível)" : ""
                      }`}
                      aria-pressed={isStart || isEnd || isInRange}
                      className={cellClass}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 space-y-2 border-t border-[var(--color-rule)] pt-3 text-xs text-[var(--color-ink-2)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>
            {checkIn && checkOut
              ? "Datas aplicadas na simulação."
              : checkIn
              ? "Agora clique na data de check-out."
              : "Selecione check-in e check-out para simular o valor total."}
          </span>
          <div className="flex items-center gap-3">
            {(checkIn || checkOut) && (
              <button
                type="button"
                onClick={() => onChangeRange("", "")}
                className="cursor-pointer font-semibold text-[var(--color-accent)] underline underline-offset-2"
              >
                Limpar datas
              </button>
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer font-semibold text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
              >
                Fechar
              </button>
            )}
          </div>
        </div>

        {(loadingAvailability || synced) && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[var(--color-muted)]">
            <span>
              {loadingAvailability
                ? "Atualizando disponibilidade..."
                : "Sincronizado com o Airbnb · datas riscadas estão ocupadas."}
            </span>
            {synced && !loadingAvailability && (
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm border border-[var(--color-rule-2)] bg-[var(--color-paper-2)]" />
                  Livre
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[var(--color-paper-3)]" />
                  Ocupado
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[var(--color-accent)]" />
                  Selecionado
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DateRangeCalendarProps {
  checkIn: string;
  checkOut: string;
  minNights: number;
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
  onChangeRange,
}: DateRangeCalendarProps) {
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);
  const [todayIso, setTodayIso] = useState("2026-12-01");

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
      onChangeRange(iso, "");
      return;
    }
    if (iso <= checkIn) {
      onChangeRange(iso, "");
      return;
    }
    onChangeRange(checkIn, iso);
  }

  const firstMonth = { year: viewYear, monthIndex: viewMonth };
  const secondMonth = addMonths(viewYear, viewMonth, 1);

  return (
    <div className="rounded-[16px] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-sm)]">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            const prev = addMonths(viewYear, viewMonth, -1);
            setViewYear(prev.year);
            setViewMonth(prev.monthIndex);
          }}
          aria-label="Mês anterior"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium text-[var(--color-text-muted)]">
          Estadia mínima padrão: {minNights} diárias
        </p>

        <button
          type="button"
          onClick={() => {
            const next = addMonths(viewYear, viewMonth, 1);
            setViewYear(next.year);
            setViewMonth(next.monthIndex);
          }}
          aria-label="Próximo mês"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {[firstMonth, secondMonth].map(({ year, monthIndex }, idx) => {
          const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
          const startWeekday = new Date(year, monthIndex, 1).getDay();
          const cells: (number | null)[] = [
            ...Array.from({ length: startWeekday }, () => null),
            ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
          ];

          return (
            <div key={`${year}-${monthIndex}`} className={idx === 1 ? "hidden md:block" : ""}>
              <h3 className="mb-3 text-center font-display text-base font-semibold text-[var(--color-text-primary)]">
                {MONTH_NAMES[monthIndex]} {year}
              </h3>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="py-1">
                    {w}
                  </span>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1">
                {cells.map((day, cellIdx) => {
                  if (!day) return <span key={`empty-${cellIdx}`} className="h-10" />;
                  const iso = toIso(year, monthIndex, day);
                  const isPast = todayIso ? iso < todayIso : false;
                  const isStart = iso === checkIn;
                  const isEnd = iso === checkOut;
                  const isInRange = Boolean(checkIn && checkOut && iso > checkIn && iso < checkOut);

                  let cellClass =
                    "h-10 w-full rounded-[8px] text-sm font-medium tabular-nums transition-colors ";
                  if (isPast) {
                    cellClass += "cursor-not-allowed text-[var(--color-text-muted)]/40 line-through";
                  } else if (isStart || isEnd) {
                    cellClass += "cursor-pointer bg-[var(--color-brand-primary)] font-semibold text-white";
                  } else if (isInRange) {
                    cellClass += "cursor-pointer bg-[var(--color-brand-cyan-soft)] text-[var(--color-text-primary)]";
                  } else {
                    cellClass +=
                      "cursor-pointer text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]";
                  }

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={isPast}
                      onClick={() => handleDayClick(iso)}
                      aria-label={`${day} de ${MONTH_NAMES[monthIndex]} de ${year}`}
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

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-text-secondary)]">
        <span>
          {checkIn && checkOut
            ? "Datas aplicadas na simulação ao lado."
            : checkIn
            ? "Agora clique na data de check-out."
            : "Selecione check-in e check-out para simular o valor total."}
        </span>
        {(checkIn || checkOut) && (
          <button
            type="button"
            onClick={() => onChangeRange("", "")}
            className="cursor-pointer font-semibold text-[var(--color-brand-primary)] underline underline-offset-2"
          >
            Limpar datas
          </button>
        )}
      </div>
    </div>
  );
}

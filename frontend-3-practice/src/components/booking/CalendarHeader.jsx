import { MONTHS_NOMINATIVE } from "../../data/date";

export function CalendarHeader({ month, year, onPrevMonth, onNextMonth }) {
  return (
    <div className="cal-header">
      <h2 className="cal-month">
        {MONTHS_NOMINATIVE[month]} {year}
      </h2>
      <div className="cal-arrows">
        <button
          className="cal-arrow"
          type="button"
          aria-label="Предыдущий месяц"
          onClick={onPrevMonth}
        >
          ‹
        </button>
        <button
          className="cal-arrow"
          type="button"
          aria-label="Следующий месяц"
          onClick={onNextMonth}
        >
          ›
        </button>
      </div>
    </div>
  );
}
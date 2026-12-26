import {
  WEEKDAYS_SHORT,
  buildCalendarGrid,
  isDateSelectable,
  isDayFullyBooked,
} from "../../data/date";

export function CalendarGrid({
  currentYear,
  currentMonth,
  selectedYear,
  selectedMonth,
  selectedDay,
  today,
  onSelectDay,
}) {
  const weeks = buildCalendarGrid(currentYear, currentMonth);

  return (
    <>
      <div className="cal-grid">
        {WEEKDAYS_SHORT.map((dow) => (
          <span className="cal-dow" key={dow}>
            {dow}
          </span>
        ))}

        {weeks.flat().map((day, index) => {
          if (day === null) {
            return (
              <button
                key={`empty-${index}`}
                className="cal-day cal-day--muted"
                type="button"
                disabled
                aria-hidden="true"
              />
            );
          }

          const selectable = isDateSelectable(day, currentMonth, currentYear, today);
          const isSelected =
            day === selectedDay &&
            currentMonth === selectedMonth &&
            currentYear === selectedYear;
          const isToday =
            day === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear();
          const fullyBooked =
            selectable && isDayFullyBooked(day, currentMonth, currentYear);

          const classes = ["cal-day"];
          if (!selectable) classes.push("cal-day--muted");
          if (isToday && !isSelected) classes.push("cal-day--today");
          if (fullyBooked) classes.push("cal-day--busy");
          if (isSelected) classes.push("cal-day--active");

          const title = !selectable
            ? "Прошедшая дата"
            : fullyBooked
              ? "Свободных окон нет"
              : undefined;

          return (
            <button
              key={`day-${currentYear}-${currentMonth}-${index}`}
              className={classes.join(" ")}
              type="button"
              disabled={!selectable}
              title={title}
              onClick={() => onSelectDay(day)}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="cal-legend">
        <span className="legend-item">
          <i className="legend-dot legend-dot--active" />
          Выбрано
        </span>
        <span className="legend-item">
          <i className="legend-dot legend-dot--busy" />
          Нет мест
        </span>
      </div>
    </>
  );
}
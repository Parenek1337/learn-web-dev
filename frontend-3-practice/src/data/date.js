export const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря",
];

export const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота",
];

export const WEEKDAYS_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const TIME_GROUPS = [
  { title: "Утро", times: ["10:00", "11:00", "11:30"] },
  { title: "День", times: ["12:30", "14:00", "15:30", "16:30"] },
  { title: "Вечер", times: ["17:30", "18:30", "19:30"] },
];

export function getToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function compareDates(date1, date2) {
  const t1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
  const t2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();
  if (t1 < t2) return -1;
  if (t1 > t2) return 1;
  return 0;
}

export function isDateSelectable(day, month, year, referenceToday) {
  const candidate = new Date(year, month, day);
  return compareDates(candidate, referenceToday) >= 0;
}

export function buildCalendarGrid(year, month) {
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startWeekday = (firstDayOfMonth.getDay() + 6) % 7;

  const weeks = [];
  let currentWeek = new Array(startWeekday).fill(null);

  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

export function generateSlotsForDate(day, month, year) {
  const seed = day + month * 3 + year;
  const isFullDayBooked = day % 10 === 9;

  return TIME_GROUPS.map((group) => ({
    title: group.title,
    items: group.times.map((time, idx) => ({
      time,
      booked: isFullDayBooked || (seed + idx) % 4 === 1,
    })),
  }));
}

export function isDayFullyBooked(day, month, year) {
  const groups = generateSlotsForDate(day, month, year);
  return groups.every((group) => group.items.every((item) => item.booked));
}

export function formatFullDate(day, month, year) {
  const dateObj = new Date(year, month, day);
  const weekday = DAYS_OF_WEEK[dateObj.getDay()];
  return `${weekday}, ${day} ${MONTHS_GENITIVE[month]} ${year}`;
}
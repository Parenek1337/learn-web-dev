// =========================================================
// 1. ДАННЫЕ И КОНСТАНТЫ
// =========================================================
const MONTHS_NOMINATIVE = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const MONTHS_GENITIVE = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря"
];

const DAYS_OF_WEEK = [
  "Воскресенье", "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота"
];

const WEEKDAYS_SHORT = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const TIME_GROUPS = [
  { title: "Утро", times: ["10:00", "11:00", "11:30"] },
  { title: "День", times: ["12:30", "14:00", "15:30", "16:30"] },
  { title: "Вечер", times: ["17:30", "18:30", "19:30"] }
];

// Базовая дата «сегодня» (обнуляем часы/минуты для точного сравнения дней)
function getToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

const today = getToday();

// =========================================================
// 2. СОСТОЯНИЕ ПРИЛОЖЕНИЯ
// =========================================================
const state = {
  currentYear: today.getFullYear(),
  currentMonth: today.getMonth(), // 0-11
  selectedYear: today.getFullYear(),
  selectedMonth: today.getMonth(),
  selectedDay: today.getDate(),
  selectedTime: null,
  slots: []
};

// =========================================================
// 3. ЧИСТЫЕ ФУНКЦИИ
// =========================================================
function compareDates(date1, date2) {
  const t1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate()).getTime();
  const t2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate()).getTime();
  if (t1 < t2) return -1;
  if (t1 > t2) return 1;
  return 0;
}

function isDateSelectable(day, month, year, referenceToday) {
  const candidate = new Date(year, month, day);
  return compareDates(candidate, referenceToday) >= 0;
}

// Возвращает массив недель (каждая неделя — 7 чисел или null для пустых ячеек)
function buildCalendarGrid(year, month) {
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // В JS воскресенье = 0, переводим к формату Пн = 0 ... Вс = 6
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

// Генерация слотов для выбранной даты (часть слотов детерминированно занята)
function generateSlotsForDate(day, month, year) {
  const seed = day + month * 3 + year;
  // Каждые 11-е число от «сегодня» (примерно) полностью занято для наглядности
  const isFullDayBooked = (day % 10 === 9);

  return TIME_GROUPS.map((group) => ({
    title: group.title,
    items: group.times.map((time, idx) => {
      const booked = isFullDayBooked || (seed + idx) % 4 === 1;
      return { time, booked };
    })
  }));
}

function formatFullDate(day, month, year) {
  const dateObj = new Date(year, month, day);
  const weekday = DAYS_OF_WEEK[dateObj.getDay()];
  return `${weekday}, ${day} ${MONTHS_GENITIVE[month]} ${year}`;
}

function isDayFullyBooked(day, month, year) {
  const groups = generateSlotsForDate(day, month, year);
  return groups.every((group) => group.items.every((item) => item.booked));
}

// =========================================================
// 4. РЕНДЕР
// =========================================================
function renderCalendar() {
  const titleEl = document.getElementById("calendar-title");
  const gridEl = document.getElementById("calendar-grid");

  titleEl.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;

  const weeks = buildCalendarGrid(state.currentYear, state.currentMonth);
  let html = WEEKDAYS_SHORT.map((dow) => `<span class="cal-dow">${dow}</span>`).join("");

  weeks.forEach((week) => {
    week.forEach((day) => {
      if (day === null) {
        html += `<button class="cal-day cal-day--muted" type="button" disabled aria-hidden="true"></button>`;
        return;
      }

      const selectable = isDateSelectable(day, state.currentMonth, state.currentYear, today);
      const isSelected =
        day === state.selectedDay &&
        state.currentMonth === state.selectedMonth &&
        state.currentYear === state.selectedYear;
      const isToday =
        day === today.getDate() &&
        state.currentMonth === today.getMonth() &&
        state.currentYear === today.getFullYear();
      const fullyBooked = selectable && isDayFullyBooked(day, state.currentMonth, state.currentYear);

      const classes = ["cal-day"];
      if (!selectable) classes.push("cal-day--muted");
      if (isToday && !isSelected) classes.push("cal-day--today");
      if (fullyBooked) classes.push("cal-day--busy");
      if (isSelected) classes.push("cal-day--active");

      const disabledAttr = !selectable ? "disabled" : "";
      const titleAttr = !selectable
        ? 'title="Прошедшая дата"'
        : fullyBooked
          ? 'title="Свободных окон нет"'
          : "";

      html += `<button class="${classes.join(" ")}" type="button" data-day="${day}" ${disabledAttr} ${titleAttr}>${day}</button>`;
    });
  });

  gridEl.innerHTML = html;

  // Навешиваем обработчики заново после каждой перерисовки
  const dayButtons = gridEl.querySelectorAll(".cal-day[data-day]:not([disabled])");
  dayButtons.forEach((btn) => {
    btn.addEventListener("click", onDayClick);
  });
}

function renderTimeSlots() {
  const dateTitleEl = document.getElementById("selected-date-title");
  const containerEl = document.getElementById("time-slots-container");

  dateTitleEl.textContent = formatFullDate(
    state.selectedDay,
    state.selectedMonth,
    state.selectedYear
  );

  const hasAvailable = state.slots.some((group) =>
    group.items.some((item) => !item.booked)
  );

  if (!hasAvailable) {
    containerEl.innerHTML = `
      <div class="slots-empty">
        <p class="slots-empty-title">На этот день свободных окон нет</p>
        <p>Выберите, пожалуйста, другую дату в календаре слева.</p>
      </div>
    `;
    return;
  }

  const html = state.slots
    .map((group, groupIdx) => {
      const groupClass =
        groupIdx === state.slots.length - 1 ? "slot-group slot-group--last" : "slot-group";

      const buttonsHtml = group.items
        .map((item) => {
          const isSelected = state.selectedTime === item.time;
          const classes = ["slot-btn"];
          if (item.booked) classes.push("slot-btn--booked");
          if (isSelected) classes.push("slot-btn--active");

          const disabledAttr = item.booked ? "disabled" : "";
          return `<button class="${classes.join(" ")}" type="button" data-time="${item.time}" ${disabledAttr}>${item.time}</button>`;
        })
        .join("");

      return `
        <div class="${groupClass}">
          <h3 class="slot-group-title">${group.title}</h3>
          <div class="slot-grid">${buttonsHtml}</div>
        </div>
      `;
    })
    .join("");

  containerEl.innerHTML = html;

  // Перевешиваем обработчики на новые кнопки слотов
  const slotButtons = containerEl.querySelectorAll(".slot-btn:not([disabled])");
  slotButtons.forEach((btn) => {
    btn.addEventListener("click", onTimeSlotClick);
  });
}

function updateBottomBar() {
  const summaryEl = document.getElementById("bottom-summary");
  const nextBtn = document.getElementById("next-step-btn");

  const formattedDate = formatFullDate(
    state.selectedDay,
    state.selectedMonth,
    state.selectedYear
  );

  if (state.selectedTime) {
    summaryEl.innerHTML = `Выбрано: <strong class="summary-accent">${formattedDate} • ${state.selectedTime}</strong>`;
    nextBtn.disabled = false;
    nextBtn.classList.remove("btn--disabled");
  } else {
    summaryEl.innerHTML = `Дата: <strong class="summary-accent">${formattedDate}</strong> · выберите свободное время`;
    nextBtn.disabled = true;
    nextBtn.classList.add("btn--disabled");
  }
}

// =========================================================
// 5. ОБРАБОТЧИКИ СОБЫТИЙ
// =========================================================
function onDayClick(event) {
  const day = Number(event.currentTarget.dataset.day);

  state.selectedDay = day;
  state.selectedMonth = state.currentMonth;
  state.selectedYear = state.currentYear;

  // Сброс времени при смене дня (чтобы не осталось время от прошлой даты)
  state.selectedTime = null;
  state.slots = generateSlotsForDate(
    state.selectedDay,
    state.selectedMonth,
    state.selectedYear
  );

  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

function onTimeSlotClick(event) {
  const time = event.currentTarget.dataset.time;
  state.selectedTime = time;

  renderTimeSlots();
  updateBottomBar();
}

function setupMonthNavigation() {
  const prevBtn = document.getElementById("prev-month-btn");
  const nextBtn = document.getElementById("next-month-btn");

  prevBtn.addEventListener("click", () => {
    state.currentMonth -= 1;
    if (state.currentMonth < 0) {
      state.currentMonth = 11;
      state.currentYear -= 1;
    }
    renderCalendar();
  });

  nextBtn.addEventListener("click", () => {
    state.currentMonth += 1;
    if (state.currentMonth > 11) {
      state.currentMonth = 0;
      state.currentYear += 1;
    }
    renderCalendar();
  });
}

function setupNextButton() {
  const nextBtn = document.getElementById("next-step-btn");
  nextBtn.addEventListener("click", () => {
    if (!state.selectedTime) return;
    const formattedDate = formatFullDate(
      state.selectedDay,
      state.selectedMonth,
      state.selectedYear
    );
    alert(`Запись выбрана: ${formattedDate} • ${state.selectedTime}`);
  });
}

// =========================================================
// 6. ИНИЦИАЛИЗАЦИЯ
// =========================================================
function init() {
  state.slots = generateSlotsForDate(
    state.selectedDay,
    state.selectedMonth,
    state.selectedYear
  );

  // По умолчанию сразу выбираем первый свободный слот сегодняшнего дня
  for (const group of state.slots) {
    const firstFree = group.items.find((item) => !item.booked);
    if (firstFree) {
      state.selectedTime = firstFree.time;
      break;
    }
  }

  setupMonthNavigation();
  setupNextButton();
  renderCalendar();
  renderTimeSlots();
  updateBottomBar();
}

document.addEventListener("DOMContentLoaded", init);
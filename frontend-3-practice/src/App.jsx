import { useState } from "react";
import { Header } from "./components/booking/Header";
import { StepBar } from "./components/booking/StepBar";
import { CalendarHeader } from "./components/booking/CalendarHeader";
import { CalendarGrid } from "./components/booking/CalendarGrid";
import { TimeSlots } from "./components/booking/TimeSlots";
import { BookingBottomBar } from "./components/booking/BookingBottomBar";
import { Footer } from "./components/booking/Footer";
import {
  formatFullDate,
  generateSlotsForDate,
  getToday,
} from "./data/date";

const today = getToday();
const initialSlots = generateSlotsForDate(
  today.getDate(),
  today.getMonth(),
  today.getFullYear()
);

function findFirstFreeTime(slotGroups) {
  for (const group of slotGroups) {
    const free = group.items.find((item) => !item.booked);
    if (free) return free.time;
  }
  return null;
}

export default function App() {
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
    day: today.getDate(),
  });
  const [slots, setSlots] = useState(initialSlots);
  const [selectedTime, setSelectedTime] = useState(() =>
    findFirstFreeTime(initialSlots)
  );

  const formattedDate = formatFullDate(
    selectedDate.day,
    selectedDate.month,
    selectedDate.year
  );

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((year) => year - 1);
    } else {
      setCurrentMonth((month) => month - 1);
    }
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((year) => year + 1);
    } else {
      setCurrentMonth((month) => month + 1);
    }
  }

  function handleDayClick(day) {
    setSelectedDate({ year: currentYear, month: currentMonth, day });
    setSelectedTime(null);
    setSlots(generateSlotsForDate(day, currentMonth, currentYear));
  }

  function handleTimeSlotClick(time) {
    setSelectedTime(time);
  }

  function handleNextStep() {
    if (!selectedTime) return;
    alert(`Запись выбрана: ${formattedDate} • ${selectedTime}`);
  }

  return (
    <div className="page">
      <Header />
      <StepBar />

      <main className="booking-main">
        <div className="container">
          <div className="booking-head">
            <p className="eyebrow">Шаг 3 из 5</p>
            <h1 className="page-title">Выберите дату и время</h1>
            <p className="page-subtitle">
              Мастер: Дмитрий Волков · Комплекс: стрижка + борода (60 мин)
            </p>
          </div>

          <div className="calendar-layout">
            <section className="panel" aria-label="Календарь">
              <CalendarHeader
                month={currentMonth}
                year={currentYear}
                onPrevMonth={handlePrevMonth}
                onNextMonth={handleNextMonth}
              />
              <CalendarGrid
                currentYear={currentYear}
                currentMonth={currentMonth}
                selectedYear={selectedDate.year}
                selectedMonth={selectedDate.month}
                selectedDay={selectedDate.day}
                today={today}
                onSelectDay={handleDayClick}
              />
            </section>

            <TimeSlots
              dateLabel={formattedDate}
              slots={slots}
              selectedTime={selectedTime}
              onSelectTime={handleTimeSlotClick}
            />
          </div>

          <BookingBottomBar
            formattedDate={formattedDate}
            selectedTime={selectedTime}
            onNext={handleNextStep}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
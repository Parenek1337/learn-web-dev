export function BookingBottomBar({ formattedDate, selectedTime, onNext }) {
  return (
    <div className="action-bar">
      <a className="btn btn--ghost" href="#">← Назад к услугам</a>

      <p className="action-summary">
        {selectedTime ? (
          <>
            Выбрано:{" "}
            <strong className="summary-accent">
              {formattedDate} • {selectedTime}
            </strong>
          </>
        ) : (
          <>
            Дата: <strong className="summary-accent">{formattedDate}</strong> ·
            выберите свободное время
          </>
        )}
      </p>

      <button
        className={`btn btn--gold${!selectedTime ? " btn--disabled" : ""}`}
        type="button"
        disabled={!selectedTime}
        onClick={onNext}
      >
        Перейти к контактам →
      </button>
    </div>
  );
}
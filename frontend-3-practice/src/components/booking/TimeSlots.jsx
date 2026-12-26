export function TimeSlots({ dateLabel, slots, selectedTime, onSelectTime }) {
  const hasAvailable = slots.some((group) =>
    group.items.some((item) => !item.booked)
  );

  return (
    <section className="panel" aria-label="Свободное время">
      <div className="slots-head">
        <div>
          <p className="slots-kicker">Свободные слоты</p>
          <h2 className="slots-date">{dateLabel}</h2>
        </div>
        <span className="slots-tz">Местное время</span>
      </div>

      {!hasAvailable ? (
        <div className="slots-empty">
          <p className="slots-empty-title">На этот день свободных окон нет</p>
          <p>Выберите, пожалуйста, другую дату в календаре слева.</p>
        </div>
      ) : (
        slots.map((group, groupIdx) => {
          const isLast = groupIdx === slots.length - 1;
          const groupClass = isLast ? "slot-group slot-group--last" : "slot-group";

          return (
            <div className={groupClass} key={group.title}>
              <h3 className="slot-group-title">{group.title}</h3>
              <div className="slot-grid">
                {group.items.map((slot) => {
                  const isSelected = selectedTime === slot.time;
                  const classes = ["slot-btn"];
                  if (slot.booked) classes.push("slot-btn--booked");
                  if (isSelected) classes.push("slot-btn--active");

                  return (
                    <button
                      key={slot.time}
                      className={classes.join(" ")}
                      type="button"
                      disabled={slot.booked}
                      onClick={() => onSelectTime(slot.time)}
                    >
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}
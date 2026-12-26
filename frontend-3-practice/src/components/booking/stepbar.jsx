const STEPS = [
  { num: "✓", kicker: "Шаг 1", label: "Дмитрий Волков", status: "done" },
  { num: "✓", kicker: "Шаг 2", label: "Стрижка + борода", status: "done" },
  { num: "3", kicker: "Шаг 3", label: "Дата и время", status: "current" },
  { num: "4", kicker: "Шаг 4", label: "Контакты", status: "upcoming" },
  { num: "5", kicker: "Шаг 5", label: "Подтверждение", status: "upcoming" },
];

export function StepBar() {
  return (
    <section className="step-bar" aria-label="Этапы записи">
      <div className="container steps">
        {STEPS.map((step, index) => {
          const isLast = index === STEPS.length - 1;
          const classes = ["step-item"];
          if (step.status === "done") classes.push("step-item--done");
          if (step.status === "current") classes.push("step-item--current");
          if (isLast) classes.push("step-item--last");

          return (
            <div className={classes.join(" ")} key={step.kicker}>
              <div className="step-num">{step.num}</div>
              <div className="step-text">
                <span className="step-kicker">{step.kicker}</span>
                <span className="step-label">{step.label}</span>
              </div>
              {!isLast && <div className="step-line" />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
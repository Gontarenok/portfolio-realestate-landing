const steps = [
  {
    number: 1,
    title: "Заявка",
    description:
      "Оставляете контакты и пожелания — мы уточняем детали в течение 30 минут.",
  },
  {
    number: 2,
    title: "Подбор",
    description:
      "Формируем shortlist из проверенных объектов с учётом бюджета и района.",
  },
  {
    number: 3,
    title: "Просмотры",
    description:
      "Организуем показы в удобное время и даём честную оценку каждого варианта.",
  },
  {
    number: 4,
    title: "Сделка",
    description:
      "Сопровождаем переговоры, проверку документов и регистрацию права собственности.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="bg-brand-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="how-heading"
          className="font-display text-2xl font-bold text-brand-950 sm:text-3xl"
        >
          Как это работает
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, title, description }) => (
            <li key={number} className="relative flex flex-col">
              <span
                className="font-display text-5xl font-bold text-brand-200"
                aria-hidden
              >
                {number}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-brand-900">
                {title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-600">
                {description}
              </p>
              {number < 4 && (
                <span
                  className="absolute -right-4 top-8 hidden text-brand-300 lg:inline"
                  aria-hidden
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

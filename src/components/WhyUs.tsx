import {
  IconCertificate,
  IconDeals,
  IconLegal,
  IconTransparency,
} from "@/components/icons";

const advantages = [
  {
    title: "Аккредитованные специалисты",
    description:
      "Риелторы с сертификатами РГР и опытом от 5 лет — знаем рынок и нюансы каждого района.",
    Icon: IconCertificate,
  },
  {
    title: "Прозрачные комиссии",
    description:
      "Фиксируем размер вознаграждения в договоре до начала работы. Без скрытых платежей.",
    Icon: IconTransparency,
  },
  {
    title: "Более 500 закрытых сделок",
    description:
      "От студий до многокомнатных квартир и загородных домов — проверенная схема подбора.",
    Icon: IconDeals,
  },
  {
    title: "Юридическое сопровождение",
    description:
      "Проверка документов, безопасные расчёты и сопровождение на всех этапах сделки.",
    Icon: IconLegal,
  },
] as const;

export function WhyUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="border-t border-brand-100 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="why-heading"
          className="font-display text-2xl font-bold text-brand-950 sm:text-3xl"
        >
          Почему мы
        </h2>
        <p className="mt-2 max-w-2xl text-brand-600">
          Работаем как партнёры, а не как посредники — ваши интересы в приоритете.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {advantages.map(({ title, description, Icon }) => (
            <li
              key={title}
              className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6 transition-shadow hover:shadow-card"
            >
              <span className="inline-flex rounded-xl bg-brand-600 p-2.5 text-white">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-brand-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

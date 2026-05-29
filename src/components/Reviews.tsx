const reviews = [
  {
    quote:
      "Искали двушку в пределах МКАД — за три недели показали восемь вариантов, купили с первого торга. Всё объяснили по комиссии заранее, без сюрпризов.",
    author: "Анна К.",
    detail: "Покупка квартиры, Химки",
  },
  {
    quote:
      "Продавали квартиру родителей. Юристы агентства нашли обременение в выписке и помогли снять до сделки. Спокойно и по делу.",
    author: "Дмитрий В.",
    detail: "Продажа, Москва",
  },
  {
    quote:
      "Переезжали из другого города — риелтор сам съездил на просмотры, прислал видео и планировки. За месяц оформили ипотеку и ключи.",
    author: "Елена и Сергей М.",
    detail: "Новостройка, Мытищи",
  },
] as const;

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-brand-100 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="reviews-heading"
          className="font-display text-2xl font-bold text-brand-950 sm:text-3xl"
        >
          Отзывы клиентов
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map(({ quote, author, detail }) => (
            <li
              key={author}
              className="flex flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-card"
            >
              <blockquote className="flex-1">
                <p className="text-sm leading-relaxed text-brand-700">
                  &ldquo;{quote}&rdquo;
                </p>
              </blockquote>
              <footer className="mt-6 border-t border-brand-100 pt-4">
                <cite className="not-italic">
                  <span className="block font-semibold text-brand-900">
                    {author}
                  </span>
                  <span className="text-xs text-brand-500">{detail}</span>
                </cite>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

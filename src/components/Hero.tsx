type HeroProps = {
  onOpenForm: () => void;
};

export function Hero({ onOpenForm }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-pattern hero-grid relative overflow-hidden"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div className="relative z-10">
          <p className="mb-3 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            Агентство недвижимости
          </p>
          <h1
            id="hero-heading"
            className="font-display text-3xl font-bold leading-tight text-brand-950 sm:text-4xl lg:text-5xl"
          >
            Найдём вашу квартиру за 30 дней
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-brand-700 sm:text-lg">
            Персональный подбор в Москве и области: от заявки до ключей — с
            прозрачными условиями и полным юридическим сопровождением.
          </p>
          <button
            type="button"
            onClick={onOpenForm}
            className="mt-8 rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-elevated transition-all hover:bg-brand-700 hover:shadow-lg active:scale-[0.98]"
          >
            Подобрать варианты
          </button>
        </div>

        <div
          className="relative mx-auto aspect-[4/3] w-full max-w-md lg:max-w-none"
          aria-hidden
        >
          <div className="absolute inset-4 rounded-2xl bg-white/60 shadow-card backdrop-blur-sm" />
          <div className="absolute bottom-8 left-8 right-8 top-12 rounded-xl building-illustration opacity-90" />
          <div className="absolute bottom-16 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent-warm shadow-md" />
          <div className="absolute right-12 top-16 h-16 w-16 rounded-full border-2 border-brand-300/50 bg-brand-50" />
          <div className="absolute left-12 top-20 h-10 w-10 rounded-lg bg-accent-warm/30" />
        </div>
      </div>
    </section>
  );
}

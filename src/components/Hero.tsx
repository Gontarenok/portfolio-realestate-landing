import Image from "next/image";
type HeroProps = {
  onOpenForm: () => void;
};

export function Hero({ onOpenForm }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-pattern hero-grid relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: "linear-gradient(135deg, rgba(240,247,252,0.92) 0%, rgba(240,247,252,0.75) 50%), url(/images/hero.jpg)" }}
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

        <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-elevated lg:max-w-none">
          <Image
            src="/images/hero.jpg"
            alt="Современная квартира — пример объекта агентства"
            width={800}
            height={600}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

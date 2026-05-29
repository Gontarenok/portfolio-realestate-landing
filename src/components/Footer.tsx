import { SITE_NAME } from "@/lib/constants";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-brand-800 bg-brand-950 py-10 text-brand-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-white">{SITE_NAME}</p>
            <p className="mt-1 text-sm">Агентство недвижимости в Москве и области</p>
          </div>
          <address className="not-italic">
            <p className="text-sm font-semibold text-white">Контакты</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <a
                  href="tel:+74951234567"
                  className="transition-colors hover:text-white"
                >
                  +7 (495) 123-45-67
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@severny-luch.ru"
                  className="transition-colors hover:text-white"
                >
                  info@severny-luch.ru
                </a>
              </li>
              <li>Москва, ул. Примерная, 12, офис 304</li>
              <li>Пн–Пт: 9:00–20:00</li>
            </ul>
          </address>
        </div>
        <p className="mt-8 border-t border-brand-800 pt-6 text-center text-xs text-brand-400 sm:text-left">
          © {currentYear} {SITE_NAME}. Все права защищены.
        </p>
      </div>
    </footer>
  );
}

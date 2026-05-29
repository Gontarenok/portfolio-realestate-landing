import { SITE_NAME } from "@/lib/constants";

type HeaderProps = {
  onOpenForm: () => void;
};

export function Header({ onOpenForm }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-brand-900 sm:text-xl"
        >
          {SITE_NAME}
        </a>
        <nav aria-label="Основная навигация">
          <ul className="flex items-center gap-4 sm:gap-8">
            <li className="hidden sm:block">
              <a
                href="#why"
                className="text-sm font-medium text-brand-700 transition-colors hover:text-brand-900"
              >
                О нас
              </a>
            </li>
            <li className="hidden sm:block">
              <a
                href="#reviews"
                className="text-sm font-medium text-brand-700 transition-colors hover:text-brand-900"
              >
                Отзывы
              </a>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenForm}
                className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Заявка
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

# Северный Луч — лендинг агентства недвижимости

Одностраничный лендинг для агентства недвижимости «Северный Луч»: подбор квартир в Москве и области, форма заявки, блоки преимуществ, этапов работы и отзывов.

## Стек

- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **Tailwind CSS**
- **next/font** — Inter (основной текст), Manrope (заголовки)

Сторонние UI-библиотеки не используются.

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Сборка для продакшена:

```bash
npm run build
npm start
```

## Скриншоты

<!-- Добавьте скриншоты после деплоя или локального прогона -->
| Breakpoint | Файл |
|------------|------|
| 375px (mobile) | `docs/screenshots/mobile-375.png` — *заглушка* |
| 768px (tablet) | `docs/screenshots/tablet-768.png` — *заглушка* |
| 1440px (desktop) | `docs/screenshots/desktop-1440.png` — *заглушка* |

## Структура страницы

1. Hero — CTA «Подобрать варианты»
2. Почему мы — 4 преимущества
3. Как это работает — 4 шага
4. Отзывы клиентов — 3 карточки
5. Форма заявки — валидация телефона +7, toast при отправке
6. Футер — контакты и копирайт

## SEO и доступность

- Метатеги `title` / `description`, Open Graph
- JSON-LD `RealEstateAgent`
- Семантическая разметка (`header`, `main`, `section`, `footer`)
- Видимые стили `:focus-visible`

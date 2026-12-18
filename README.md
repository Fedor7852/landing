# landing — статический лендинг Aurora

Мини-проект **«Статический лендинг»**: одностраничный сайт на Next.js (App Router,
TypeScript) с компонентной архитектурой и CSS-модулями. Макет повторяет референс
[«Aurora — Design meaningful experiences»](https://i.pinimg.com/736x/9f/54/03/9f5403a1f77a1f0b917ebb21e9ede5a8.jpg)
из подборки [Pinterest «Minimal landing page»](https://nl.pinterest.com/ideas/minimal-landing-page/926399184828/).

![Референс, сохранённый в docs/reference.jpg](docs/reference.jpg)

## Запуск

```bash
npm install        # или pnpm install
npm run dev        # http://localhost:3000
npm run build      # production-сборка
npm run start      # запуск собранной версии
npm run lint       # ESLint
```

Стек: **Next.js 16.5.2**, React 19, TypeScript, ESLint, App Router, CSS-модули
(без Tailwind), шрифты **Playfair Display** и **Inter Variable** подключены локально
через `@fontsource` (не требуют сети при сборке и показе).

## Анализ референса (задание 1)

**Секции лендинга:**

| Блок | Что содержит |
|---|---|
| Header | логотип Aurora, навигация (Продукт, Возможности, Отзывы, Контакты), кнопка «Начать работу» |
| Hero | бейдж «Новое · Aurora 2.0», крупный serif-заголовок с курсивным акцентом, описание, две CTA-кнопки («Начать бесплатно», «Смотреть обзор»), фото интерьера в арке |
| Stats | тёмная плашка с 4 показателями (12K+, 98%, 6M+, 24/7) и декоративной звездой |
| Features | подпись «Создано для команд», заголовок, список из 3 возможностей с иконками, карточка-отзыв, макет панели Aurora |
| Footer | CTA-заголовок «Давайте создадим что-то красивое», e-mail, колонки ссылок, копирайт |

**Цветовая палитра:**

| Роль | Цвет |
|---|---|
| Фон страницы | `#EDE7E1` (тёплый крем/беж) |
| Основной текст, тёмные блоки | `#1C1B19` (почти чёрный) |
| Карточки/поверхности | `#FBF8F4`, `#F5F0EA` |
| Вторичный текст | `#5E5852`, `#7C756D` |
| Линии/границы | `rgba(28, 27, 25, 0.12)` |
| Акцент рейтинга | `#B98D4F` |
| Тона миниатюр в дашборде | `#2C2A27`, `#C9A78B`, `#7C8064`, `#D9C9B6` |

**Шрифты:** дисплейный serif **Playfair Display** (заголовки, 400–600 + курсив) и
**Inter Variable** (текст, кнопки, навигация). Заголовок H1 — 86 px на десктопе,
64 px на планшете, 46,5 px на мобильном.

## Структура проекта

```
landing/
├── app/
│   ├── layout.tsx          метаданные, подключение шрифтов и globals.css
│   ├── globals.css         сброс, CSS-переменные палитры, шрифты, .container
│   ├── page.tsx            Header → Hero → Stats → Features → Footer
│   └── favicon.ico
├── components/
│   ├── Header.tsx / Header.module.css      шапка, навигация, мобильное меню (client)
│   ├── Hero.tsx / Hero.module.css          hero-секция, CTA, изображение в арке
│   ├── Stats.tsx / Stats.module.css        плашка с показателями
│   ├── Features.tsx / Features.module.css  возможности, отзыв
│   ├── Dashboard.tsx / Dashboard.module.css макет панели управления (CSS)
│   ├── Footer.tsx / Footer.module.css      футер
│   ├── Logo.tsx                            логотип (звезда + AURORA)
│   └── icons.tsx                           SVG-иконки (стрелки, календарь, ракета и т. д.)
├── public/images/hero.jpg  фото для hero (вырезано из референса)
├── docs/
│   ├── reference.jpg       референс с Pinterest
│   ├── desktop-1440.png    скриншот 1440 px
│   ├── tablet-768.png      скриншот 768 px
│   ├── mobile-375.png      скриншот 375 px
│   └── mobile-menu-375.png мобильное меню
├── next.config.ts
└── README.md
```

`app/page.tsx` подключает компоненты последовательно, как в задании:

```tsx
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Stats />
      <Features />
      <Footer />
    </main>
  );
}
```

## Реализация по заданиям

| Задание | Результат |
|---|---|
| 1.1–1.3. Референс, секции, палитра | `docs/reference.jpg`, таблицы выше |
| 2.1. Создание проекта | `create-next-app`: TypeScript, ESLint, App Router, без Tailwind и `src/` |
| 2.2. Лишние файлы удалены | в `app/` остались `layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`; `page.module.css` и стандартные SVG из `public/` удалены |
| 2.3. Глобальные стили | `app/globals.css`: `box-sizing`, сброс `margin`/`padding`, `list-style`, шрифты, `overflow-x: hidden`, CSS-переменные палитры, `scroll-behavior` + `scroll-padding-top` под липкую шапку, `.container` |
| 3.1–3.3. Компоненты | `Header`, `Hero`, `Stats`, `Features`, `Footer` (+ `Dashboard`, `Logo`, `icons`) отдельными файлами; страница отображается без ошибок |
| 4.1–4.2. Hero | `Hero.module.css`: flex-колонка, CTA, крупный serif-заголовок; `Hero.tsx` — бейдж, `<h1>` с `em`, абзац, две кнопки, `next/image` |
| 4.3. Features | CSS Grid: две колонки (текст + дашборд) на десктопе, одна на планшете; список возможностей, карточка-отзыв, макет панели |
| 4.4. Footer | CTA-заголовок, e-mail, 3 колонки ссылок, копирайт |
| 5.1–5.3. Адаптивность | медиазапросы в каждом модуле (900/960/1020/1040/700/560/480 px), проверка на 375 / 768 / 1440 |

## Соответствие референсу

| Референс | Реализация |
|---|---|
| Кремовый фон, тёмный текст | `--bg: #ede7e1`, `--ink: #1c1b19` |
| Крупный serif с курсивом | Playfair Display 500, курсивная часть заголовка — `<em>` |
| Кнопки-«таблетки» | `border-radius: 999px`, тёмная заливка / контурная с иконкой play |
| Фото интерьера в арке | `next/image`, `border-top-left-radius: clamp(140px, 21vw, 250px)` |
| Тёмная плашка статистики с разделителями | `Stats.module.css`: grid, `border-left`, скругление 30 px |
| Секция «Built for creators» | `Features.tsx`: eyebrow, заголовок, 3 пункта с иконками, отзыв, дашборд |
| Дашборд с сайдбаром, KPI и прогресс-барами | `Dashboard.tsx` + `Dashboard.module.css` (без картинки, чистый CSS) |
| Тёплые акценты в миниатюрах | `#2c2a27`, `#c9a78b`, `#7c8064`, `#d9c9b6` |

## Адаптивность (проверено в Chrome DevTools)

| Ширина | Поведение |
|---|---|
| 1440 px | шапка с полной навигацией; hero в 2 колонки; 4 показателя в ряд; features в 2 колонки; дашборд с сайдбаром |
| 768 px | навигация скрыта, бургер открывает меню; hero в 1 колонку; показатели 2×2; дашборд под текстом |
| 375 px | hero, список, дашборд и футер в 1 колонку; показатели — вертикально; CTA на всю ширину; сайдбар дашборда скрыт |

Проверки в браузере:

- `document.documentElement.scrollWidth` равен ширине окна на 375 / 768 / 1440 —
  горизонтальной прокрутки нет;
- шрифты Playfair Display и Inter Variable загружены (`document.fonts.check` — `true`);
- `next/image` загружен (737×1010 px, `complete: true`);
- клик по бургеру открывает `#mobile-menu`, клик по ссылке закрывает меню и переходит
  к якорю; навигация по якорям работает (`#features`, `#contact`) с учётом липкой шапки;
- ошибок в консоли и исключений нет; `next build` и `eslint` проходят.

### Скриншоты

**Десктоп 1440 px**

![Десктоп 1440px](docs/desktop-1440.png)

**Планшет 768 px**

![Планшет 768px](docs/tablet-768.png)

**Мобильный 375 px**

![Мобильный 375px](docs/mobile-375.png)

**Мобильное меню**

![Мобильное меню](docs/mobile-menu-375.png)

## Реализация компонентов

- `Header` — клиентский компонент (`"use client"`): бургер, `useState`, закрытие меню
  по `Escape` и по клику на ссылку, `aria-expanded`/`aria-controls`. На десктопе
  навигация и кнопка «Начать работу», на ≤900 px — только логотип и бургер.
- `Hero` — серверный компонент: бейдж, заголовок `<h1>`, лид, две CTA-ссылки,
  изображение `next/image` с `fill`, `priority`, `sizes` и `alt`.
- `Stats` — данные в массиве, `.map()` с `key`; декоративная звезда скрыта от
  скринридеров (`aria-hidden`).
- `Features` — список возможностей из массива (иконка + текст), карточка-отзыв
  (`figure`/`blockquote`/`figcaption`), дашборд как отдельный компонент.
- `Dashboard` — `role="img"` с описательным `aria-label`, потому что это декоративный
  макет интерфейса; прогресс-бары — блоки с шириной из данных.
- `Footer` — семантический `<footer id="contact">`, якорные и внешние ссылки
  (`rel="noreferrer"`), копирайт.

Все секции стилизованы через **CSS-модули** (`*.module.css`) — классы изолированы,
глобальными остались только сброс, палитра, шрифты и `.container`.
Изображение для hero вырезано из референса (исходный фотоассет в задании не
прилагался), сам референс сохранён в `docs/reference.jpg`; при желании фото можно
заменить файлом `public/images/hero.jpg` с тем же именем.

## Источники

- Референс: Pinterest, [Minimal landing page](https://nl.pinterest.com/ideas/minimal-landing-page/926399184828/)
  (изображение: [Aurora](https://i.pinimg.com/736x/9f/54/03/9f5403a1f77a1f0b917ebb21e9ede5a8.jpg)).
- Next.js Documentation — App Router: https://nextjs.org/docs/app
- Next.js: CSS Modules: https://nextjs.org/docs/app/building-your-application/styling/css-modules
- MDN Web Docs — CSS: https://developer.mozilla.org/ru/docs/Web/CSS
- Behance: https://www.behance.net

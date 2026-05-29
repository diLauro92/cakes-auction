# Аукцион тортов

Веб-приложение для аукциона невыкупленных тортов. Кондитеры выставляют лоты, покупатели делают ставки.

## Стек

Vue 3 (Composition API, `<script setup>`) · TypeScript · Vite · Pinia · Vue Router · SCSS · Swiper · IMask

## Особенности

- Слоистая архитектура: `api/` → `stores/` → `components/`
- Типизированные моки через `api/`-слой — готовность к переезду на реальный бэкенд без изменения сторов и компонентов
- Свои UI-примитивы (`app-button`, `app-input`, `app-modal`, `app-select`, `app-radio`, `app-checkbox`, `app-phone-input`, `app-textarea`)
- Логика форм вынесена в композаблы (`useRegistrationForm`, `useCreateAuctionForm`)
- ESLint 9 (flat config) + Prettier

## Запуск

\`\`\`bash
npm install
npm run dev
\`\`\`

## Скрипты

- `npm run dev` — dev-сервер
- `npm run build` — продакшен-сборка
- `npm run preview` — превью продакшен-сборки
- `npm run lint` — ESLint с автофиксом
- `npm run format` — Prettier
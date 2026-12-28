# Medcard

Домашняя медкарта: график чекапов, врачи и документы в телефоне, чтобы показать их на приёме.

Приложение: https://hladkaya-dev.github.io/medcard/

Репозиторий публичный. Здесь только код и выдуманные примеры, никаких настоящих медицинских данных.

- [План и итерации](docs/plan.md)
- [Правила архитектуры и работы](CLAUDE.md)

## Локальный запуск

Нужен Node.js 22.12 или новее (`node -v`).

```sh
git clone https://github.com/hladkaya-dev/medcard.git
cd medcard
npm install
npm run dev
```

Приложение откроется на http://localhost:5173/medcard/ и обновляется при сохранении файлов.

| Команда | Что делает |
| --- | --- |
| `npm run dev` | Сервер разработки с HMR |
| `npm run lint` | ESLint и границы слоёв FSD |
| `npm run typecheck` | Проверка типов |
| `npm run check` | Линтер, типы и сборка: то же, что в CI |
| `npm run preview` | Просмотр готовой сборки (после `npm run build`) |

## Изменения

Работа идёт в отдельной ветке и попадает в `main` через pull request.
CI запускает `npm run check`, а после слияния сайт публикуется сам.

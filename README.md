# Session Analyzer (React Native)

## Описание

React Native приложение для анализа пользовательских сессий с нестабильным API и неконсистентными данными.

Проект реализован с акцентом на:

- устойчивость к повреждённым данным
- производительность на больших объёмах
- корректную навигацию относительно текущего отображения
- формальную реализацию кластеризации

---

## Архитектура

### Технологии

- React Native (CLI)
- TypeScript
- Redux Toolkit
- TanStack React Query v5
- FlashList
- Zod (runtime validation)

---

## Data Flow

API → Zod Validation → Normalization → Severity Calculation → UI

---

## Severity

Severity реализована как:

- монотонная функция
- логарифмическое сглаживание (log1p)
- saturation через exp
- corrupted сессии усиливаются

### Почему log?

- подавляет выбросы
- гарантирует монотонность
- 1000 deadClicks не доминируют над jsError

---

## Pending Requests

Алгоритм:

1. Проход по событиям
2. net.request помечается незавершённым
3. net.response / error / abort закрывают requestId
4. Второй проход отмечает pending

Edge cases:

- request без requestId
- response без request
- одинаковые timestamp
- нестабильный порядок

---

## Таймлайн

- Стабильная сортировка (ts + stableIndex)
- Категоризация:
  - navigation
  - ui
  - network
  - error
  - console
  - performance
  - unknown
- Фильтрация дорожек
- JSON панель безопасна для больших данных

---

## Next Navigation

Работает относительно текущего отображения:

- Next session
- Next error
- Next failed request
- Next pending request

Если элементов нет — корректное UX-сообщение.

---

## Кластеризация

### Модель представления

Сессия представляется как последовательность:

category:type

### Алгоритм

- Longest Common Subsequence (LCS)
- Similarity = LCS / max(lenA, lenB)

### Diff

Side-by-side визуализация:

A | B
a | a
b | b
c | -
d | d

Сложность: O(n²)

---

## Устойчивость к неконсистентности

- Zod .catch() fallback
- Unknown category
- Защита от undefined
- UI не падает на вложенных JSON

---

## Известные ограничения

- LCS O(n²) — может быть дорогим для очень длинных сессий
- Diff демонстрационный (в реальном проекте нужно сравнение со всеми загруженными сессиями)
- Нет виртуализации JSON

---

## Возможные улучшения

- WebWorker/JSI для LCS
- Heatmap severity
- Графическое отображение дорожек
- Persist состояния Redux

---

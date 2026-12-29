# CS2 CARDS — Collector Card Studio (HLTV · FIFA Style)

Конструктор колекційних карточок гравців **Counter-Strike 2** у стилі FIFA Ultimate Team з переведенням статистики **HLTV Rating 3.0** у шкалу `0–99`.

## Можливості
- **CS2 ролі**: `RIF`, `AWP`, `IGL`, `ENT`, `LRK`.
- **FIFA-стати (0–99)** на основі HLTV: `FIR` (Firepower), `ENT` (Entrying), `TRD` (Trading), `OPN` (Opening), `CLS` (Closing), `UTL` (Utility).
- **Автоконвертер HLTV → FIFA** прямо в інтерфейсі:
  - `HLTV Rating 3.0` (`1.09` → `85 OVR`, `1.23` → `92 OVR`, `1.36` → `99 OVR`).
  - Вбудований конвертер сирих барів `0–100` з HLTV у збалансовану шкалу FIFA `40–99`.
- **Прозорий експорт у PNG** (1-в-1 із прев’ю, без темного фону за прозорим фото гравця).
- **Адаптивний інтерфейс** для ПК та телефонів.

## Імпорт команди з HLTV (фото гравців + лого)
Скрипт `scripts/import-hltv-team.mjs` витягує лого команди, прозорі `bodyshot` PNG фото гравців і додає команду в `data/teams.json`:

```powershell
node scripts/import-hltv-team.mjs https://www.hltv.org/team/8297/furia
```

Якщо HLTV.org повертає захист Cloudflare на прямий запит, просто відкрий сторінку команди у браузері, натисни `Ctrl + S` (**Webpage, Complete / Веб-сторінка повністю**, наприклад `furia.html`) і запусти:

```powershell
node scripts/import-hltv-team.mjs --from-html furia.html
```

## Локальний запуск
```powershell
npx serve .
```

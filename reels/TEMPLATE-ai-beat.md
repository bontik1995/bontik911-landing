# Шаблон «AI-монтаж под бит» — базовый формат

Основан на разборе рефа 4 (DZ_rY5KBfZK) в [STYLE.md](STYLE.md).
Тема роликов: лендинги, ИИ-агенты, ИИ-видео.

---

## Спецификация

| Параметр | Значение |
|---|---|
| Формат | 1080×1920, 9:16, 30 fps |
| Длина | 10–14 с (реф — 10 с) |
| Планов | 8–11 |
| Шаг склейки | **3 доли бита** ≈ 1,35 с при 133 BPM |
| Паттерн длин | `3 3 2 3 4 2 3 3` долей — где 2 доли, там ускорение |
| Переходы | **только hard cut**, ноль эффектов |
| Текст | нет — кроме финального кадра |
| Грейд | единый на весь ролик, тёплый плёночный |

Ритм — единственный источник динамики. Никаких зумов, глитчей и whoosh. Если ролик кажется вялым — режь чаще, не добавляй эффектов.

## Структура

| Планы | Роль | Что в кадре |
|---|---|---|
| 1 | **Аттракцион** | Самый абсурдный/сильный кадр. Прямой взгляд в камеру, фишай, крупно. Не разгон — сразу максимум. |
| 2–3 | Мир | Устанавливаем среду: улица, машина, интерьер. Общие планы. |
| 4–6 | Эскалация | Абсурд нарастает. Чередуй общий → крупный → общий. |
| 7–8 | Кульминация | Самое движение: бег, разгон, толпа. |
| 9 | **Финал** | Либо возврат к герою из кадра 1 (луп), либо кадр с логотипом/оффером. |

Правило крупности: **два соседних плана не должны быть одной крупности.** Общий → фишай-крупный → средний → общий. Это и создаёт ощущение скорости при спокойном шаге склейки.

## Промпт-формула для Hyperframes

```
[СУБЪЕКТ + внешность] + [ДЕЙСТВИЕ] + [ЛОКАЦИЯ] + [ОПТИКА/КРУПНОСТЬ] + СТИЛЕВОЙ ХВОСТ
```

**Стилевой хвост — копируется в КАЖДЫЙ промпт без изменений.** Это то, что склеивает разные клипы в один ролик:

```
shot on 35mm film, anamorphic lens, moody low-key lighting, warm amber highlights
and cool shadows, shallow depth of field, subtle film grain, cinematic color grade,
vertical 9:16 framing, subject centered
```

**Герой должен быть один и тот же во всех кадрах** — опиши его один раз и повторяй дословно. В рефе 4 это работает именно так: один типаж проходит через все девять планов.

### Крупности — вставляй одну из строк

| Роль | Строка в промпт |
|---|---|
| Аттракцион | `extreme close-up, fisheye lens, direct eye contact with camera` |
| Общий | `wide establishing shot, full body, static camera` |
| Средний | `medium shot, waist up, slow handheld movement` |
| Деталь | `macro close-up on hands, shallow focus` |
| Движение | `tracking shot, side profile, subject running` |

## Готовые промпты под твои темы

Герой (фиксируй во всех): `a bald bearded man in a black leather coat and black turtleneck`

**Лендинги**
1. `...standing in an empty parking garage holding a giant glowing browser window like a shield, wide establishing shot, full body, static camera` + хвост
2. `...dragging an enormous physical mouse cursor across a wet night street on a rope, tracking shot, side profile` + хвост
3. `...watching a wall of identical paper website mockups peel off a building facade and fly away like birds, wide shot` + хвост

**ИИ-агенты**
4. `...surrounded by a dozen small white robots carrying his shopping bags through a supermarket aisle, medium shot, waist up` + хвост
5. `...sitting motionless in an office chair while three identical copies of himself type on floating keyboards around him, wide shot` + хвост
6. `...extreme close-up, fisheye lens, direct eye contact with camera, a tiny white robot perched on his shoulder whispering into his ear` + хвост

**ИИ-видео**
7. `...carrying a giant camera lens on his shoulder with two men in balaclavas, crossing a street, tracking shot` + хвост
8. `...standing in a living room where a film projector floats in mid-air projecting onto smoke, wide shot` + хвост
9. `...macro close-up on hands, shallow focus, holding a glowing film strip that unspools into light` + хвост

**Универсальные аттракционы (кадр 1)**
10. `...extreme close-up, fisheye lens, direct eye contact with camera, surrounded by a dense crowd of paparazzi with flashing phones` + хвост
11. `...riding a hoverboard down a supermarket aisle while cash flies behind him, tracking shot` + хвост
12. `...sitting in a car filled with white smoke at night, only his silhouette visible, medium shot through windshield` + хвост

## Рендер в Hyperframes

- **Рендери сразу вертикаль 9:16.** Твои текущие клипы — 1280×720 горизонт: при кропе теряется 60 % кадра, а апскейл до 1080 px по ширине мылит картинку.
- Если вертикали нет — держи субъекта строго по центру и оставляй воздух сверху и снизу.
- Клип 8–9 с достаточен на 6 планов по 1,35 с: скрипт нарезает разные куски одного клипа.
- 4–6 клипов хватает на ролик 12 с.

## Сборка

Кинь отрендеренные клипы в `reels/clips/` и запусти:

```bash
cd reels && ./build.sh -i clips -b 133 -m track.mp3 -d 12 -o reel.mp4
```

Без `-m` вместо музыки подкладывается метроном на нужном BPM — так видно глазами, попадают ли склейки в бит.

Скрипт сам: кропает в 9:16, накладывает единый грейд, режет по паттерну долей, склеивает, добавляет музыку, отдаёт 1080×1920 H.264.

Флаги: `-b` BPM · `-d` длина · `-p` паттерн долей · `-g none` отключить грейд.

## Открытый вопрос: чем этот формат продаёт

В рефе 4 текста нет вообще — это чистый вайб-ролик музыканта, ему продавать нечего кроме образа. Тебе нужно, чтобы зритель понял, что ты делаешь лендинги и ИИ-видео. Варианты, от мягкого к жёсткому:

1. **Финальный кадр-визитка** — 1,5 с: логотип + одна строка оффера. Формат остаётся чистым.
2. **Три слова за ролик** — по одному слову крупным капсом на планах 1, 5 и 9. Как в рефе 2: белый капс без обводки, слово появляется и гаснет.
3. **Сам ролик как кейс** — формат рефа 5: ролик в плеере + блок «PROMPT» под ним. Тогда зритель видит и результат, и чем сделано.

Пункт 1 — по умолчанию, пока не решим иначе.

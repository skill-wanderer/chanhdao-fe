# AI image templates for library covers

Three books have no cover art in their source PDF. They currently show a plain
typographic stand-in. To replace one, generate an image from its prompt and save
it over the file named above the prompt. No code change is needed.

| Book | File to overwrite |
| --- | --- |
| Kinh Kim Cang Giảng Giải (Thích Thanh Từ) | `public/images/courses/kinh-kim-cang-giang-giai-thanh-tu.jpg` |
| Kinh Kim Cang Lược Giảng (Tuyên Hóa) | `public/images/courses/kinh-kim-cang-luoc-giang-tuyen-hoa.jpg` |
| Kinh Diệu Pháp Liên Hoa Giảng Giải (Tuyên Hóa) | `public/images/courses/kinh-phap-hoa-giang-giai-tuyen-hoa.jpg` |

- Format: JPG, **800 × 1200 px** (2:3). Other shapes are cropped to 2:3.
- The shelf shows the image alone, so the title has to be part of the picture.
- Check every Vietnamese diacritic. If the generator gets them wrong, delete the
  "Text" line from the prompt and add the text in an image editor.
- Keep the left edge quiet: the site draws a spine shadow there.

The other four books use the cover or title page printed in their PDF.

## Kinh Kim Cang Giảng Giải – Thích Thanh Từ

`public/images/courses/kinh-kim-cang-giang-giai-thanh-tu.jpg`

```text
Book cover, portrait 2:3, 800x1200 px. Vietnamese Buddhist art, fine gold line
work on a deep warm brown background (#2b2117 to #5a4526), soft light, calm,
generous empty space.
Subject: a golden vajra standing upright above an open lotus, one clear beam of
diamond-white light cutting through mist, faint Zen ink-brush mountains behind.
Text, exactly, elegant serif, gold: at the top "KINH KIM CANG" and below it
"Giảng Giải"; at the bottom "Hòa thượng Thích Thanh Từ".
No people, no watermark, no logo, no other text.
```

## Kinh Kim Cang Lược Giảng – Tuyên Hóa

`public/images/courses/kinh-kim-cang-luoc-giang-tuyen-hoa.jpg`

```text
Book cover, portrait 2:3, 800x1200 px. Vietnamese Buddhist art, fine gold line
work on a deep warm brown background (#2b2117 to #5a4526), soft light, calm,
generous empty space.
Subject: the Buddha seated in meditation under a Bodhi tree, seen from a little
distance, an alms bowl resting on a mat in the foreground.
Text, exactly, elegant serif, gold: at the top "KINH KIM CANG" and below it
"Lược Giảng"; at the bottom "Hòa thượng Tuyên Hóa".
No other people, no watermark, no logo, no other text.
```

## Kinh Diệu Pháp Liên Hoa Giảng Giải – Tuyên Hóa

`public/images/courses/kinh-phap-hoa-giang-giai-tuyen-hoa.jpg`

```text
Book cover, portrait 2:3, 800x1200 px. Vietnamese Buddhist art, fine gold line
work on a deep warm brown background (#2b2117 to #5a4526), soft light, calm,
generous empty space.
Subject: a jewelled stupa rising from a lotus pond among soft clouds, lotus
petals falling like rain.
Text, exactly, elegant serif, gold: at the top "KINH DIỆU PHÁP LIÊN HOA" and
below it "Giảng Giải"; at the bottom "Hòa thượng Tuyên Hóa".
No people, no watermark, no logo, no other text.
```

/*
  ─────────────────────────────────────────────────────────────
  CARL'S LIFE — the items shown in the "Carl's Life" section.

  Put your files in the life/ folder (images, PDFs, anything),
  then add one entry per file below and reload the page.

  Every entry needs:
    kind   'image' | 'file' | 'note'
    title  what it is called
    date   shown small above the title, e.g. 'March 2024'

  kind: 'image'  → src (e.g. 'life/beach.jpg'), alt
  kind: 'file'   → src (e.g. 'life/cv.pdf'), ext ('PDF'), meta ('240 KB')
  kind: 'note'   → body (a short paragraph)

  Paths are relative, so the site works from a folder or a
  GitHub Pages project URL alike.

  Leave src out and the card shows a plain placeholder instead
  of a broken image, which is handy while you are still deciding.

  The three entries below are SAMPLES — replace them.
  ─────────────────────────────────────────────────────────────
*/
window.LIFE_ITEMS = [
  {
    kind: 'note',
    date: 'Sample',
    title: 'A note about this page',
    body: 'This shelf holds the parts of a life that do not fit into a case study. Send over the photos and documents and each one gets a card here.',
  },
  {
    kind: 'image',
    date: 'Sample',
    title: 'A photograph',
    caption: 'Drop an image into life/ and point src at it.',
    initial: '§',
  },
  {
    kind: 'file',
    date: 'Sample',
    title: 'A document',
    ext: 'PDF',
    meta: 'Replace with your file',
    caption: 'A CV, a letter, a transcript — anything worth keeping.',
  },
];

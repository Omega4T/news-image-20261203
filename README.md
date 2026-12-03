# news-image-20261203

Entry for make.fun **"Sum up 3 December's world news in one image"**
($100, top 50 paid). The program copies the bundled front-page image to
`$MAKEFUN_OUTPUT_DIR/entry.png`.

## The image

A 1024x1024 front page, **WORLD NEWS — THURSDAY 3 DECEMBER 2026**, summing
up the day's six biggest verified stories:

1. **Russia strikes kill 25 in Ukraine** — German embassy in Kyiv damaged;
   Rubio warns the war may spread (BBC / Reuters)
2. **Hormuz: tanker hit by sea mine** — Iran's Revolutionary Guards confirm
   the blast as the war escalates (Reuters)
3. **Epstein Files Act II passes Senate** — unanimous vote sends the
   disclosure bill to Trump's desk (CNN)
4. **Nepal declares 4,000 flood missing dead** — August flood death toll
   nearly doubles to 5,366 (AP)
5. **Kim ends first state visit to China** — Kim and Xi pledge closer ties
   in Beijing (multiple outlets)
6. **Nvidia's Huang faces Senate hearing** — senators press the CEO over AI
   chips reaching China (Reuters / Al Jazeera)

Background: AI-generated navy newsprint illustration (no text); all
headlines composited with PIL (DejaVu Sans Bold) so the text stays sharp.

## The program

`main.ts` — Node 22, stdlib only, no network. It copies `entry.png`
byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and
sets mode 0644. Running it twice produces identical bytes.

## License

MIT — see `LICENSE`.

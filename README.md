# adamp-iot.github.io

Osobní web. Stojí jen na velkém písmu.

```
npm install
npm run dev
npm run build        # Vercel
npm run build:pages  # GitHub Pages
```

Texty projektů jsou v `src/content/portfolio.ts` a `server/details.ts`, zbytek v `src/i18n.tsx`.

Velké nápisy na úvodu a na konci jsou křivky z písma Six Caps, takže se roztáhnou přesně na šířku okna. Nový nápis přidáš do `WORDS` ve `scripts/letters.py` a skript spustíš:

```
pip install fonttools brotli
python scripts/letters.py
```

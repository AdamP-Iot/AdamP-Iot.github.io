"""Vytáhne z písma Six Caps obrysy velkých nápisů do src/letters.ts.

pip install fonttools brotli
python scripts/letters.py
"""
import json
from pathlib import Path
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).parent.parent
FONTS = [TTFont(ROOT / 'src/fonts' / name) for name in ('six-caps-latin.woff2', 'six-caps-latin-ext.woff2')]
WORDS = ['ADAM', 'PICKA', 'NAPIŠ', 'MI', 'SAY', 'HELLO']


def word(text):
    letters, x = [], 0
    low = high = left = right = None
    for char in text:
        font = next(f for f in FONTS if ord(char) in f.getBestCmap())
        glyphs, name = font.getGlyphSet(), font.getBestCmap()[ord(char)]
        k = 1000 / font['head'].unitsPerEm
        pen = SVGPathPen(glyphs, ntos=lambda n: f'{n:.0f}')
        glyphs[name].draw(TransformPen(pen, (k, 0, 0, -k, x, 0)))
        box = BoundsPen(glyphs)
        glyphs[name].draw(TransformPen(box, (k, 0, 0, -k, x, 0)))
        x0, y0, x1, y1 = box.bounds
        left = x0 if left is None else left
        right, low, high = x1, min(low or 0, y0), max(high or 0, y1)
        letters.append(pen.getCommands())
        x += glyphs[name].width * k
    return {'box': [round(left), round(low), round(right - left), round(high - low)], 'letters': letters}


data = {text: word(text) for text in WORDS}
lines = ['// Vytvořil scripts/letters.py z písma Six Caps.',
         'export interface Word { box: number[]; letters: string[] }', '',
         'export const words: Record<string, Word> = {']
for text, item in data.items():
    lines += [f"  '{text}': {{", f"    box: {json.dumps(item['box'])},", '    letters: [']
    lines += [f"      '{d}'," for d in item['letters']]
    lines += ['    ],', '  },']
(ROOT / 'src/letters.ts').write_text('\n'.join(lines + ['};', '']))
print({k: v['box'] for k, v in data.items()})

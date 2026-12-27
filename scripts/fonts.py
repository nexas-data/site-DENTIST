"""Micșorează fonturile din app/fonts: grosimile 400–700, iar la „latin-ext” doar literele europene (cu ă, ș, ț) și monedele.
Rulare după înlocuirea unui font: python3 scripts/fonts.py   (necesită fonttools și brotli)"""
from pathlib import Path
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

for f in sorted((Path(__file__).resolve().parent.parent / 'app' / 'fonts').glob('*-wght-normal.woff2')):
    inainte = f.stat().st_size
    font = instantiateVariableFont(TTFont(f), {'wght': (400, 400, 700)})
    if 'latin-ext' in f.name:
        o = Options()
        o.layout_features = ['*']
        s = Subsetter(o)
        s.populate(unicodes=[*range(0x100, 0x180), *range(0x218, 0x21C), *range(0x20A0, 0x20C1)])
        s.subset(font)
    font.flavor = 'woff2'
    font.save(f)
    print(f'{f.name}  {inainte // 1024} -> {f.stat().st_size // 1024} KB')

"""Rebuild the Latin UI subsets with fontTools[woff]. Keep original fonts for standalone HTML."""
from pathlib import Path
from importlib import import_module
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1] / 'client'
# Include every Latin character in current copy, including proper names.
characters = import_module('subset-fonts').site_characters()
chars = {ord(c) for c in characters if ord(c) < 0x3000}
for source, name in {
    'cab65cb4b5': 'cormorant',
    'a73267451a': 'cormorant-italic',
    'inter-latin-v21': 'inter',
    'a9de07ea33': 'caveat',
}.items():
    font = TTFont(root / 'public/fonts' / (source + '.woff2'))
    options = subset.Options()
    options.layout_features = ['kern', 'liga', 'mark', 'mkmk']
    sub = subset.Subsetter(options=options)
    sub.populate(unicodes=chars)
    sub.subset(font)
    out = root / 'src/assets/fonts' / (name + '-ui.woff2')
    font.save(out)
    print(out.name, out.stat().st_size)

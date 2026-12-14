"""Build the heading subset for the planetary history lesson from Noto Serif SC."""
from argparse import ArgumentParser
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from fontTools import subset
from fontTools.ttLib import TTFont
from importlib import import_module

fonts = import_module("subset-fonts")
parser = ArgumentParser(description=__doc__)
parser.add_argument("--source", type=Path, help="Original NotoSerifSC variable TTF")
args = parser.parse_args()
root = fonts.ROOT / 'src'
parts = ['　太阳系如何运作《宇宙和谐》']
for file in ['views/SolarHistoryView.vue', 'views/CosmicModelsView.vue',
             'components/ObserverExperiments.vue', 'components/DebateTimeline.vue', 'components/OrbitLaws.vue']:
    text = (root / file).read_text(encoding='utf-8')
    parts.extend(re.findall(r'<(?:h[123]|blockquote|p class="opening")[^>]*>(.*?)</(?:h[123]|blockquote|p)>', text, re.S))
    # Also include short dynamic titles passed to the bilingual helper.
    parts.extend(re.findall(r"\btr\(\s*'([^'\n]{1,38})'", text))
chars = ''.join(sorted(set(re.findall(r'[\u3000-\u31ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]', ''.join(parts)))))
dest = root / 'assets/fonts/orbit-serif.woff2'
with TemporaryDirectory() as temp:
    source = args.source or Path(temp) / 'NotoSerifSC.ttf'
    if not args.source:
        fonts.download(f'{fonts.UPSTREAM}/notoserifsc/NotoSerifSC%5Bwght%5D.ttf', source)
    with TTFont(source) as font:
        missing = set(map(ord, chars)) - set(font.getBestCmap())
        if missing:
            raise SystemExit('Missing glyphs: ' + ''.join(map(chr, missing)))
    subset.main([str(source), f'--text={chars}', '--flavor=woff2', f'--output-file={dest}'])
print(f'{dest.name}: {len(chars)} characters, {dest.stat().st_size:,} bytes')

"""Build the three field-guide title fonts with fontTools[woff].

npm pack @fontsource/noto-serif-sc@5.3.2 --ignore-scripts
python scripts/subset-discovery.py fontsource-noto-serif-sc-5.3.2.tgz
"""
import io
import re
import sys
import tarfile
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

src = Path(__file__).resolve().parents[1] / 'client/src'
components = {
    'geography': 'Geo* ClimateChart RiverJourney WaterCycle',
    'ocean': 'Ocean*',
    'ecology': 'SoilIsland HabitatAtlas EcologyWalk FieldNotes',
}

with tarfile.open(sys.argv[1]) as archive:
    file = 'package/files/noto-serif-sc-chinese-simplified-600-normal.woff2'
    data = archive.extractfile(file).read()

for topic, patterns in components.items():
    paths = list((src / 'views').glob(topic.title() + '*.vue'))
    for pattern in patterns.split():
        paths.extend((src / 'components').glob(pattern + '.vue'))
    titles = []
    for path in paths:
        text = path.read_text(encoding='utf-8')
        titles.extend(re.findall(r'<h[123]\b[^>]*>(.*?)</h[123]>', text, re.S))
    # Include alternate states of quizzes, slides and topic menus.
    for path in [*paths, *(src / 'data').glob(topic + '*.js')]:
        titles.extend(re.findall(r"(?:title|question|quiz|name):\s*\[\s*'([^']+)'", path.read_text(encoding='utf-8')))
    titles.append({'geography': '地理', 'ocean': '海洋专题', 'ecology': '生态'}[topic])
    chars = set(re.findall(r'[一-鿿，。、？！]', ''.join(titles)))
    font = TTFont(io.BytesIO(data))
    missing = chars.difference(map(chr, font.getBestCmap()))
    if missing:
        raise ValueError('Missing characters: ' + ''.join(sorted(missing)))
    subsetter = subset.Subsetter()
    subsetter.populate(text=''.join(sorted(chars)))
    subsetter.subset(font)
    dest = src / 'assets/fonts' / (topic + '-titles.woff2')
    font.save(dest)
    print(topic, len(chars), dest.stat().st_size)

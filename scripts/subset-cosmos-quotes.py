"""Create the offline font used by the two Chinese Cosmos quotations.

Run after refreshing noto-serif-sc.woff2 or changing the quotation text.
Requires fontTools[woff]. The checked-in source font and its OFL license
are shared with the rest of the site, so this step needs no network access.
"""

from pathlib import Path
import re

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / 'client/src/assets/fonts/noto-serif-sc.woff2'
output = ROOT / 'client/src/assets/fonts/cosmos-quotes-serif.woff2'
messages = (ROOT / 'client/src/stores/i18n.js').read_text(encoding='utf-8')
quotes = re.findall(r"\bquote:\s*'([^']*[\u4e00-\u9fff][^']*)'", messages)
if len(quotes) != 2:
    raise SystemExit('Expected two Chinese quotations in i18n.js; update this script if the messages change.')
characters = ''.join(sorted(set(''.join(quotes))))
font = TTFont(source)
missing = set(map(ord, characters)) - set(font.getBestCmap())
font.close()
if missing:
    raise SystemExit('Source font lacks these characters: ' + ''.join(map(chr, sorted(missing))))
subset.main([str(source), f'--text={characters}', '--flavor=woff2', f'--output-file={output}'])
print(f'{output.name}: {output.stat().st_size:,} bytes, {len(characters)} characters')

"""Build the offline Chinese serif subset for homepage prose.

Run after editing homepage copy or refreshing noto-serif-sc.woff2.
Requires Node and fontTools[woff]. No network access is needed.
"""

import json
from pathlib import Path
import subprocess

from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
source = root / 'client/src/assets/fonts/noto-serif-sc.woff2'
output = root / 'client/src/assets/fonts/home-serif.woff2'
script = """
import { messages } from './client/src/stores/i18n.js';
import { subjects } from './client/src/data/taxonomy.js';
import { featured } from './client/src/data/catalog.js';
console.log(JSON.stringify([
  ...Object.values(messages).flatMap(m => Object.values(m.home)),
  ...subjects.flatMap(s => [s.motto, s.mottoEn]),
  ...featured().flatMap(a => [a.summary, a.en.summary]),
]));
"""
strings = json.loads(subprocess.check_output(
    ['node', '--input-type=module', '-e', script], cwd=root, text=True, encoding='utf-8'
))
characters = ''.join(sorted({c for text in strings if isinstance(text, str) for c in text
                             if '\u2e80' <= c <= '\u9fff' or '\uf900' <= c <= '\ufaff'
                             or '\ufe10' <= c <= '\uffef'}))
font = TTFont(source)
missing = set(map(ord, characters)) - set(font.getBestCmap())
font.close()
if missing:
    raise SystemExit('Source font lacks: ' + ''.join(map(chr, sorted(missing))))
subset.main([str(source), f'--text={characters}', '--flavor=woff2', f'--output-file={output}'])
print(f'{output.name}: {output.stat().st_size:,} bytes, {len(characters)} characters')

"""Refresh the two self-hosted Chinese fonts with the site's current character set.

Run with Python and fontTools[woff] after adding site copy. Network access is
only needed to refresh these assets, which are checked in for offline builds.
"""

from argparse import ArgumentParser
from pathlib import Path
from shutil import copyfile
from tempfile import TemporaryDirectory
from urllib.request import urlopen

from fontTools import subset

ROOT = Path(__file__).resolve().parents[1] / "client"
UPSTREAM = "https://raw.githubusercontent.com/google/fonts/main/ofl"
FAMILIES = {
    "notosanssc": ("NotoSansSC", "noto-sans-sc"),
    "notoserifsc": ("NotoSerifSC", "noto-serif-sc"),
}


def site_characters():
    characters = set(map(chr, range(32, 127)))
    for path in [ROOT / "index.html", *(ROOT / "src").rglob("*")]:
        if path.suffix in {".css", ".html", ".js", ".vue"}:
            characters.update(c for c in path.read_text(encoding="utf-8") if c.isprintable())
    return "".join(sorted(characters))


def download(url, path):
    with urlopen(url, timeout=60) as response:
        path.write_bytes(response.read())


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--source-dir", type=Path, help="Directory with the original TTF and OFL files")
    args = parser.parse_args()
    destination = ROOT / "src/assets/fonts"
    destination.mkdir(parents=True, exist_ok=True)
    licenses = ROOT / "public/fonts"
    licenses.mkdir(parents=True, exist_ok=True)
    characters = site_characters()
    with TemporaryDirectory() as directory:
        for family, (original, local) in FAMILIES.items():
            filename = f"{original}.ttf"
            license_name = f"{family}-OFL.txt"
            source = Path(directory) / filename
            license_file = licenses / f"{local}-OFL.txt"
            if args.source_dir:
                source = args.source_dir / filename
                copyfile(args.source_dir / license_name, license_file)
            else:
                download(f"{UPSTREAM}/{family}/{original}%5Bwght%5D.ttf", source)
                download(f"{UPSTREAM}/{family}/OFL.txt", license_file)
            output = destination / f"{local}.woff2"
            subset.main([str(source), f"--text={characters}", "--flavor=woff2", f"--output-file={output}"])
            print(f"{output.name}: {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()

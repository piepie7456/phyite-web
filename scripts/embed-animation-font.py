"""Embed the site's Inter font in the standalone animation pages."""

from base64 import b64encode
from pathlib import Path
import re


PUBLIC = Path(__file__).resolve().parents[1] / "client/public"
BEGIN = "  /* BEGIN EMBEDDED INTER */"
END = "  /* END EMBEDDED INTER */"


def main():
    fonts = PUBLIC / "fonts"
    font = b64encode((fonts / "inter-latin-v21.woff2").read_bytes()).decode("ascii")
    # Each animation can be redistributed as a standalone HTML document.
    license_text = "\n".join(
        line.rstrip() for line in (fonts / "inter-OFL.txt").read_text(encoding="utf-8").splitlines()
    ).strip()
    css = f"""{BEGIN}
  @font-face {{
    font-family: "Inter";
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
    src: url(data:font/woff2;base64,{font}) format("woff2");
  }}
  /*
{license_text}
  */
{END}"""
    pattern = re.compile(re.escape(BEGIN) + r".*?" + re.escape(END), re.S)
    for path in sorted((PUBLIC / "animations").rglob("*.html")):
        raw = path.read_bytes()
        html = raw.decode("utf-8").replace("\r\n", "\n")
        if BEGIN not in html:
            html = html.replace("</style>", f"{BEGIN}\n{END}\n</style>", 1)
        html, count = pattern.subn(lambda _: css, html, count=1)
        if not count:
            raise ValueError(f"Missing font block or style element in {path}")
        if b"\r\n" in raw:
            html = html.replace("\n", "\r\n")
        output = html.encode("utf-8")
        if output != raw:
            path.write_bytes(output)


if __name__ == "__main__":
    main()

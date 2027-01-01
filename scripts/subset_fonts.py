# /// script
# dependencies = ["fonttools", "brotli"]
# ///
"""サイトで使っている文字だけの小さな日本語書体を作る（2027-01-01）。

なぜ: 日本語の書体は1本で約1MBあり、そのまま読むと1ページ約6MBになる。
使い方:  npx astro build && uv run scripts/subset_fonts.py
  dist/ の HTML に出てくる文字を集め、次の2つを書き出す。
    src/assets/fonts/ja/*.woff2        小さな書体
    src/styles/fonts-ja-subset.css     その読み込み（fonts.css のあとに読む）
やり直しを忘れた時: 足りない文字が出たページだけ、fonts.css の元の書体が読まれる。
  文字は欠けない（重くなるだけ）。メニューや記事を大きく足した時にやり直す。
"""
import html, pathlib, re
from fontTools.subset import Options, Subsetter, load_font, save_font

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "src/assets/fonts/ja"
CSS = ROOT / "src/styles/fonts-ja-subset.css"

# サイトに出る文字 ＋ かな・約物・全角英数（文を少し直しても足りるように）
# ＋ 矢印などの記号（元の書体は漢字・かなの範囲だけで読む設定なので、記号はこちらに全部入れる）
chars = {ord(c) for f in (ROOT / "dist").rglob("*.html") for c in html.unescape(f.read_text())}
assert len(chars) > 300, "先に npx astro build をしてください"
chars |= {*range(0x3000, 0x3100), *range(0xFF01, 0xFF61), *range(0x20, 0x3000)}
chars = {c for c in chars if c >= 0x20}

# fonts.css に書いてある日本語の書体（family・太さ・ファイル）をそのまま対象にする
faces = re.findall(
    r'font-family: "([^"]+)";\s*font-style: normal;\s*font-display: swap;\s*font-weight: (\d+);\s*src:\s*'
    r"url\((@fontsource/[^)]*-japanese-[^)]*\.woff2)\)",
    (ROOT / "src/styles/fonts.css").read_text(),
)
assert faces, "fonts.css から日本語の書体が見つかりません"


def ranges(codes):
    out, codes = [], sorted(codes)
    start = prev = codes[0]
    for c in codes[1:] + [None]:
        if c is None or c != prev + 1:
            out.append(f"U+{start:X}" if start == prev else f"U+{start:X}-{prev:X}")
            start = c
        prev = c
    return ",".join(out)


OUT.mkdir(parents=True, exist_ok=True)
css = ["/* scripts/subset_fonts.py が作るファイル。手で直さない */"]
for family, weight, src in faces:
    opt = Options()
    opt.flavor = "woff2"
    opt.layout_features = ["*"]
    font = load_font(str(ROOT / "node_modules" / src), opt)
    have = chars & set(font.getBestCmap())
    sub = Subsetter(opt)
    sub.populate(unicodes=have)
    sub.subset(font)
    name = f"{family.lower().replace(' ', '-')}-{weight}.woff2"
    save_font(font, str(OUT / name), opt)
    css.append(
        f'@font-face {{\n\tfont-family: "{family}";\n\tfont-style: normal;\n\tfont-display: swap;\n'
        f'\tfont-weight: {weight};\n\tsrc: url("../assets/fonts/ja/{name}") format("woff2");\n'
        f"\tunicode-range: {ranges(have)};\n}}"
    )
    print(f"{name}: {len(have)}文字 {(OUT / name).stat().st_size // 1024}KB")
CSS.write_text("\n".join(css) + "\n")

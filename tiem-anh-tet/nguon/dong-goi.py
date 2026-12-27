"""Gộp trang.html, khung.js, may.js và font thành một file index.html chạy không cần mạng.
Dùng: python3 dong-goi.py <thư mục node_modules có @fontsource/baloo-2 và @fontsource/be-vietnam-pro>"""
import base64, pathlib, sys
o = pathlib.Path(__file__).parent
nm = pathlib.Path(sys.argv[1]) / "@fontsource"
VI = "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB"
LA = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122"
css = ""
for goi, ten, dam in [("baloo-2", "Baloo 2", 800), ("be-vietnam-pro", "Be Vietnam Pro", 500), ("be-vietnam-pro", "Be Vietnam Pro", 700)]:
    for bo, r in [("vietnamese", VI), ("latin", LA)]:
        b = base64.b64encode((nm / goi / "files" / f"{goi}-{bo}-{dam}-normal.woff2").read_bytes()).decode()
        css += f'@font-face{{font-family:"{ten}";font-weight:{dam};src:url(data:font/woff2;base64,{b}) format("woff2");unicode-range:{r}}}\n'
h = (o / "trang.html").read_text()
for moc, nd in [("/*FONTS*/", css), ("/*KHUNG*/", (o / "khung.js").read_text()), ("/*MAY*/", (o / "may.js").read_text())]:
    h = h.replace(moc, nd)
for f in o.glob("*.webp"):
    h = h.replace(f"/*WEBP {f.stem}*/", "data:image/webp;base64," + base64.b64encode(f.read_bytes()).decode())
assert "/*WEBP" not in h
(o.parent / "index.html").write_text(h)

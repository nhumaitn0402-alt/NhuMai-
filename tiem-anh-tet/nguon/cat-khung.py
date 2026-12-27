"""Cắt ô hồng #FF00FF trong ảnh khung thành chỗ trống, đổi nền đen ngoài viền thành trắng, lưu WebP.
Dùng: python3 cat-khung.py <ảnh gốc> <tên>"""
import sys, pathlib, numpy as np
from PIL import Image
from scipy import ndimage as nd
im = Image.open(sys.argv[1]).convert("RGB"); a = np.asarray(im).astype(float)
print(sys.argv[2], im.size)
m = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
lab, n = nd.label(m > 150); sz = nd.sum(m > 150, lab, range(1, n + 1))
lo = np.isin(lab, [i + 1 for i, s in enumerate(sz) if s > 5000])
lab, n = nd.label(lo)
for sl in nd.find_objects(lab): print("  o x,y,w,h:", sl[1].start, sl[0].start, sl[1].stop - sl[1].start, sl[0].stop - sl[0].start)
# mép ô: lấy màu của điểm sạch gần nhất để không còn ám hồng
gan = nd.binary_dilation(lo, iterations=5); lem = gan & (m > 25)
i = nd.distance_transform_edt(gan, return_distances=False, return_indices=True)
b = a.copy(); b[lem] = a[i[0][lem], i[1][lem]]
al = np.where(nd.binary_dilation(lo, iterations=2), 0, 255).astype(float)
al = np.where(gan, nd.gaussian_filter(al, .9), 255)
# nền đen nối với mép ảnh
den = a.max(2) < 60; lab, _ = nd.label(den)
mep = set(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]) - {0}
ngoai = np.isin(lab, list(mep))
if ngoai.mean() > .005 and a[ngoai].mean() < 14:
    ng = nd.binary_dilation(ngoai, iterations=3); xam = a.max(2) - a.min(2) < 40
    b[ngoai | (ng & xam)] = 255
    vm = np.zeros_like(den); vm[:14] = vm[-14:] = True; vm[:, :14] = vm[:, -14:] = True
    b[vm & xam & (a.max(2) < 170)] = 255; print("  nen den -> trang")
Image.fromarray(np.dstack([b, al]).round().clip(0, 255).astype("uint8"), "RGBA").save(pathlib.Path(__file__).parent / f"{sys.argv[2]}.webp", quality=90, method=4)

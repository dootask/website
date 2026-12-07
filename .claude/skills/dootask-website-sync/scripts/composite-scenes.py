#!/usr/bin/env python3
"""
composite-scenes.py

Composite raw Playwright screenshots captured by capture-scenes.mjs into
2232x1392 native macOS Electron-framed PNGs (matching kanban.png / kanban-dark.png
baseline: SW=395, profile_y=80, traffic_diff=0) and sync outputs into
public/screenshots/ and docs/images/.

Usage:
  python3 composite-scenes.py --raw-dir=/tmp/dootask-raw [--scenes=kanban,ai-chat]
"""

import argparse
import os
import shutil
import sys
import numpy as np
from PIL import Image, ImageDraw

W, H, SW = 2232, 1392, 395
RW = W - SW

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEBSITE_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, '../../../..'))
PUB_ZH = os.path.join(WEBSITE_ROOT, 'public/screenshots')
PUB_EN = os.path.join(WEBSITE_ROOT, 'public/screenshots/en')
DOCS_ZH = os.path.join(WEBSITE_ROOT, 'docs/images')
DOCS_EN = os.path.join(WEBSITE_ROOT, 'docs/images/en')

# Scene catalog:
# mode:
#   sidebar    -> align sidebar to profile_y=80 + paste native macOS traffic lights (0..395, 0..76)
#   modal      -> full-width scale + blend ONLY the 3 native macOS dots (no rectangle bleed)
#   full_doc   -> 62px top bar matching doc top color + 3 native dots + full-width doc body
#   editor     -> full-width scale + blend ONLY the 3 native macOS dots (OnlyOffice / Draw.io / Mind)
# targets: list of (root_dir, light_name, dark_name) relative to locale (zh vs en)
SCENES = {
    'dashboard': {
        'mode': 'sidebar',
        'pub': ('dashboard.png', 'hero-dashboard-dark.png'),
        'docs': ('dashboard.png', 'hero-dashboard-dark.png'),
    },
    'kanban': {
        'mode': 'sidebar',
        'pub': ('kanban.png', 'kanban-dark.png'),
        'docs': ('kanban.png', 'kanban-dark.png'),
    },
    'gantt': {
        'mode': 'sidebar',
        'pub': ('gantt.png', 'hero-gantt-dark.png'),
        'docs': ('gantt.png', 'hero-gantt-dark.png'),
    },
    'calendar': {
        'mode': 'sidebar',
        'pub': ('calendar.png', 'calendar-dark.png'),
        'docs': ('calendar.png', 'calendar-dark.png'),
    },
    'im': {
        'mode': 'sidebar',
        'pub': ('im.png', 'hero-im-dark.png'),
        'docs': ('im.png', 'hero-im-dark.png'),
    },
    'files': {
        'mode': 'sidebar',
        'pub': ('files.png', 'hero-files-dark.png'),
        'docs': ('files.png', 'hero-files-dark.png'),
    },
    'ai-assistant': {
        'mode': 'sidebar',
        'pub': ('ai-assistant.png', 'hero-assistant-dark.png'),
        'docs': ('ai-assistant.png', 'hero-assistant-dark.png'),
    },
    'hero-ai': {
        'mode': 'sidebar',
        'crop_right_h': 1284,
        'pub': ('hero-ai.png', 'hero-ai-dark.png'),
        'docs': ('hero-ai.png', 'hero-ai-dark.png'),
    },
    'story-models': {
        'mode': 'sidebar',
        'pub': ('story-models.png', 'story-models-dark.png'),
        'docs': ('story-models.png', 'story-models-dark.png'),
    },
    'story-crm': {
        'mode': 'sidebar',
        'pub': ('story-crm.png', 'story-crm-dark.png'),
        'pub_aliases': [('app-crm.png', 'light'), ('app-crm-dark.png', 'dark')],
        'docs': ('story-crm.png', 'story-crm-dark.png'),
    },
    'app-okr': {
        'mode': 'sidebar',
        'pub': ('app-okr.png', 'app-okr-dark.png'),
        'docs': ('app-okr.png', 'app-okr-dark.png'),
    },
    'app-approve': {
        'mode': 'sidebar',
        'pub': ('app-approve.png', 'app-approve-dark.png'),
        'docs': ('app-approve.png', 'app-approve-dark.png'),
    },
    'app-asset': {
        'mode': 'sidebar',
        'pub': ('app-asset.png', 'app-asset-dark.png'),
        'docs': ('app-asset.png', 'app-asset-dark.png'),
    },
    'app-kpi': {
        'mode': 'sidebar',
        'pub': ('app-kpi.png', 'app-kpi-dark.png'),
        'docs': ('app-kpi.png', 'app-kpi-dark.png'),
    },
    'app-search': {
        'mode': 'modal',
        'pub': ('app-search.png', 'app-search-dark.png'),
        'docs': ('app-search.png', 'app-search-dark.png'),
    },
    'flow-doc': {
        'mode': 'full_doc',
        'pub': ('flow-doc.png', 'flow-doc-dark.png'),
        'docs': ('flow-doc.png', 'flow-doc-dark.png'),
    },
    # Docs-only scenes
    'apps': {
        'mode': 'sidebar',
        'docs': ('apps.png', 'apps-dark.png'),
    },
    'task-detail': {
        'mode': 'sidebar',
        'docs': ('task-detail.png', 'task-detail-dark.png'),
    },
    'app-crm-detail': {
        'mode': 'sidebar',
        'docs': ('app-crm-detail.png', 'app-crm-detail-dark.png'),
    },
    'app-payslip': {
        'mode': 'sidebar',
        'docs': ('app-payslip.png', 'app-payslip-dark.png'),
    },
    'ai-ppt': {
        'mode': 'editor',
        'docs': ('ai-ppt.png', 'ai-ppt-dark.png'),
    },
    'ai-excel': {
        'mode': 'editor',
        'docs': ('ai-excel.png', 'ai-excel-dark.png'),
    },
    'app-word-ai': {
        'mode': 'editor',
        'docs': ('app-word-ai.png', 'app-word-ai-dark.png'),
    },
    'app-drawio': {
        'mode': 'editor',
        'docs': ('app-drawio.png', 'app-drawio-dark.png'),
    },
    'app-mindmap': {
        'mode': 'editor',
        'docs': ('app-mindmap.png', 'app-mindmap-dark.png'),
    },
}


def load_native_refs():
    kl = Image.open(os.path.join(PUB_ZH, 'kanban.png')).convert('RGB')
    kd = Image.open(os.path.join(PUB_ZH, 'kanban-dark.png')).convert('RGB')
    kl_bg = tuple(int(v) for v in np.array(kl)[60, 200])
    kd_bg = tuple(int(v) for v in np.array(kd)[60, 200])
    return kl, kd, kl_bg, kd_bg


def detect_seam(im):
    arr = np.array(im)
    y_probe = min(1150, arr.shape[0] - 40)
    bg0 = arr[y_probe, 20].astype(int)
    for x in range(340, min(460, arr.shape[1])):
        if np.abs(arr[y_probe, x].astype(int) - bg0).sum() > 8:
            return x
    return 383


def extract_native_dots_rgba(ref, w_strip, h_strip):
    ref_strip = np.array(ref.crop((0, 0, w_strip, h_strip))).astype(float)
    ref_bg = ref_strip[h_strip - 4, w_strip - 4]
    dist = np.abs(ref_strip - ref_bg).sum(axis=2)
    yy, xx = np.ogrid[:h_strip, :w_strip]
    dot_mask = (
        ((xx - 36.5) ** 2 + (yy - 32.5) ** 2 <= 13.5 ** 2)
        | ((xx - 74.5) ** 2 + (yy - 32.5) ** 2 <= 13.5 ** 2)
        | ((xx - 112.5) ** 2 + (yy - 32.5) ** 2 <= 13.5 ** 2)
    )
    alpha = np.where(dot_mask, np.clip((dist - 12) / 36.0, 0.0, 1.0), 0.0)[..., None]
    return ref_strip, alpha


def composite_sidebar(raw, ref, sb_bg, is_dark, crop_right_h=None):
    seam = detect_seam(raw)
    bg = (15, 15, 17) if is_dark else (255, 255, 255)
    div = (36, 36, 40) if is_dark else (230, 232, 236)

    sb_raw = raw.crop((0, 0, seam, raw.height)).resize((SW, H), Image.LANCZOS)
    sb_arr = np.array(sb_raw)
    col = sb_arr[5:160, 180].astype(int)
    cur_py = next((y + 5 for y, px in enumerate(col) if np.abs(px - np.array(sb_bg)).sum() > 14), 20)

    sb_aligned = Image.new('RGB', (SW, H), sb_bg)
    body_h = min(1240 - 80, 1240 - cur_py)
    sb_aligned.paste(sb_raw.crop((0, cur_py, SW, cur_py + body_h)), (0, 80))
    sb_aligned.paste(sb_raw.crop((0, 1250, SW, H)), (0, 1250))
    sb_aligned.paste(ref.crop((0, 0, SW, 76)), (0, 0))

    canvas = Image.new('RGB', (W, H), bg)
    canvas.paste(sb_aligned, (0, 0))

    if crop_right_h and crop_right_h < raw.height:
        right = raw.crop((seam, 0, raw.width, crop_right_h))
        new_rh = int(round(right.height * RW / right.width))
        canvas.paste(right.resize((RW, new_rh), Image.LANCZOS), (SW, (H - new_rh) // 2))
    else:
        right = raw.crop((seam, 0, raw.width, raw.height))
        canvas.paste(right.resize((RW, H), Image.LANCZOS), (SW, 0))

    ImageDraw.Draw(canvas).line([(SW, 0), (SW, H)], fill=div, width=1)
    return canvas


def composite_modal_or_editor(raw, ref):
    canvas = raw.resize((W, H), Image.LANCZOS)
    c_arr = np.array(canvas)
    ref_strip, alpha = extract_native_dots_rgba(ref, 160, 64)
    blended = (ref_strip * alpha + c_arr[:64, :160].astype(float) * (1.0 - alpha)).astype(np.uint8)
    canvas.paste(Image.fromarray(blended), (0, 0))
    return canvas


def composite_full_doc(raw, ref):
    top_bg = tuple(int(v) for v in np.array(raw)[12, min(500, raw.width - 10)])
    doc_clean = raw.crop((4, 4, raw.width - 4, raw.height - 4))
    canvas = Image.new('RGB', (W, H), top_bg)
    ref_strip, alpha = extract_native_dots_rgba(ref, 180, 62)
    out_strip = (ref_strip * alpha + np.array(top_bg) * (1.0 - alpha)).astype(np.uint8)
    canvas.paste(Image.fromarray(out_strip), (0, 0))
    canvas.paste(doc_clean.resize((W, H - 62), Image.LANCZOS), (0, 62))
    return canvas


def audit(label, im, ref, sb_bg, mode):
    if mode == 'sidebar':
        a = np.array(im)
        r = np.array(ref)
        diff = int(np.abs(a[:72, :395].astype(int) - r[:72, :395].astype(int)).max())
        col = a[40:140, 180].astype(int)
        py = next((y + 40 for y, px in enumerate(col) if np.abs(px - np.array(sb_bg)).sum() > 14), None)
        print(f'  OK {label:36s} {im.size} traffic_diff={diff:2d} profile_y={py}')
    else:
        print(f'  OK {label:36s} {im.size} ({mode})')


def main():
    parser = argparse.ArgumentParser(description='Composite raw DooTask screenshots into 2232x1392 native macOS PNGs.')
    parser.add_argument('--raw-dir', required=True, help='Directory containing <locale>-<scene>[-dark].png files')
    parser.add_argument('--scenes', default='all', help='Comma-separated scene IDs or "all"')
    parser.add_argument('--locales', default='zh,en', help='Comma-separated locales (zh,en)')
    parser.add_argument('--themes', default='light,dark', help='Comma-separated themes (light,dark)')
    args = parser.parse_args()

    scene_ids = list(SCENES.keys()) if args.scenes == 'all' else [s.strip() for s in args.scenes.split(',') if s.strip()]
    locales = [l.strip() for l in args.locales.split(',') if l.strip()]
    themes = [t.strip() for t in args.themes.split(',') if t.strip()]

    unknown = [s for s in scene_ids if s not in SCENES]
    if unknown:
        print(f'Unknown scene IDs: {unknown}', file=sys.stderr)
        sys.exit(1)

    os.makedirs(PUB_ZH, exist_ok=True)
    os.makedirs(PUB_EN, exist_ok=True)
    os.makedirs(DOCS_ZH, exist_ok=True)
    os.makedirs(DOCS_EN, exist_ok=True)

    kl, kd, kl_bg, kd_bg = load_native_refs()
    processed = 0

    for locale in locales:
        pub_dir = PUB_EN if locale == 'en' else PUB_ZH
        docs_dir = DOCS_EN if locale == 'en' else DOCS_ZH
        for theme in themes:
            is_dark = theme == 'dark'
            sfx = '-dark.png' if is_dark else '.png'
            ref = kd if is_dark else kl
            sb_bg = kd_bg if is_dark else kl_bg

            for sid in scene_ids:
                raw_path = os.path.join(args.raw_dir, f'{locale}-{sid}{sfx}')
                if not os.path.exists(raw_path):
                    continue
                spec = SCENES[sid]
                mode = spec['mode']
                raw = Image.open(raw_path).convert('RGB')

                if mode == 'sidebar':
                    out_im = composite_sidebar(raw, ref, sb_bg, is_dark, spec.get('crop_right_h'))
                elif mode == 'full_doc':
                    out_im = composite_full_doc(raw, ref)
                else:
                    out_im = composite_modal_or_editor(raw, ref)

                written = []
                if 'pub' in spec:
                    fname = spec['pub'][1] if is_dark else spec['pub'][0]
                    dst = os.path.join(pub_dir, fname)
                    out_im.save(dst, optimize=True)
                    written.append(dst)
                    for alias_name, alias_theme in spec.get('pub_aliases', []):
                        if alias_theme == theme:
                            shutil.copy2(dst, os.path.join(pub_dir, alias_name))

                if 'docs' in spec:
                    fname = spec['docs'][1] if is_dark else spec['docs'][0]
                    dst = os.path.join(docs_dir, fname)
                    if written:
                        shutil.copy2(written[0], dst)
                    else:
                        out_im.save(dst, optimize=True)
                    for alias_name, alias_theme in spec.get('docs_aliases', []):
                        if alias_theme == theme:
                            shutil.copy2(dst, os.path.join(docs_dir, alias_name))

                audit(f'{locale}/{sid}{sfx}', out_im, ref, sb_bg, mode)
                processed += 1

    print(f'\nComposited {processed} screenshot(s) cleanly.')


if __name__ == '__main__':
    main()

# Rehace stage/tl_v1.js y stage/tl_v2.js a partir de audio/lines.json y audio/voz/*.ts.json,
# conservando las pausas entre frases del montaje anterior (frases nuevas: pausa por defecto).
# Uso: python3 build_tl.py [v1|v2] [pausa_extra_por_frase=0]
import json, subprocess, sys, os
V = os.path.dirname(os.path.abspath(__file__))
name = sys.argv[1]; trim = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
old = json.loads(open(f'{V}/stage/tl_{name}.js').read()[len('window.TL='):].rstrip(';\n'))
keys = [k for k in json.load(open(f'{V}/audio/lines.json')) if k.startswith(name + '_')]
ok = list(old['segs']); gaps = {}
for i, k in enumerate(ok):
    prev_end = old['segs'][ok[i - 1]]['start'] + old['segs'][ok[i - 1]]['dur'] if i else 0
    gaps[k] = old['segs'][k]['start'] - prev_end
last = old['segs'][ok[-1]]; tail = old['total'] - (last['start'] + last['dur'])
dur = lambda k: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{V}/audio/voz/{k}.mp3'], capture_output=True, text=True).stdout)
def words(k, start):
    out, cur = [], None
    for ch in json.load(open(f'{V}/audio/voz/{k}.ts.json')):
        for c, s, e in zip(ch['characters'], ch['character_start_times_seconds'], ch['character_end_times_seconds']):
            if c.isspace():
                if cur: out.append(cur); cur = None
                continue
            if not cur: cur = {'w': '', 's': round(start + s, 3), 'e': 0}
            cur['w'] += c; cur['e'] = round(start + e, 3)
    if cur: out.append(cur)
    return out
segs, t = {}, 0.0
for i, k in enumerate(keys):
    g = gaps.get(k, 0.75 if i else 0.7)
    if i: g = max(0.35, g - trim)
    start = round(t + g, 3); d = round(dur(k), 3)
    segs[k] = {'start': start, 'dur': d, 'words': words(k, start)}
    t = start + d
total = round(t + tail, 3)
open(f'{V}/stage/tl_{name}.js', 'w').write('window.TL=' + json.dumps({'segs': segs, 'total': total}, ensure_ascii=False) + ';\n')
print(name, 'total', total, 's ·', len(segs), 'frases')

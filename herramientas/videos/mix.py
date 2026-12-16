# Uso: python3 mix.py <v1|v2> <carpeta_frames> <salida.mp4> <musica> <vol_musica>
import json, subprocess, sys, os
V = os.path.dirname(os.path.abspath(__file__))
name, frames, outmp4, music, mvol = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], float(sys.argv[5])
TL = json.loads(open(f'{V}/stage/tl_{name}.js').read()[len('window.TL='):].rstrip(';\n'))
cues = json.load(open(f'{frames}/cues.json'))
total = cues['total']
def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-3000:]); sys.exit(1)

# 1) Voz
ins, fl = [], []
for i, (k, s) in enumerate(TL['segs'].items()):
    ins += ['-i', f'{V}/audio/voz/{k}.mp3']
    d = int(s['start'] * 1000)
    fl.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={d}|{d}[v{i}]')
n = len(TL['segs'])
fl.append(''.join(f'[v{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,apad,atrim=0:{total}[out]')
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fl), '-map', '[out]', f'{frames}/voice.wav'])

# 2) Efectos
ins, fl = [], []
for i, (t, sfx, vol) in enumerate(cues['cues']):
    ins += ['-i', f'{V}/audio/efectos/{sfx}.mp3']
    d = max(0, int(t * 1000))
    fl.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,volume={vol * 0.55:.3f},adelay={d}|{d}[s{i}]')
m = len(cues['cues'])
fl.append(''.join(f'[s{i}]' for i in range(m)) + f'amix=inputs={m}:normalize=0,apad,atrim=0:{total}[out]')
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fl), '-map', '[out]', f'{frames}/sfx.wav'])

# 3) Música con "ducking" (baja sola cuando habla la voz) y mezcla final
fo = max(0, total - 2.5)
fc = (f'[2:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{total},volume={mvol},afade=t=in:d=0.6,afade=t=out:st={fo}:d=2.5[m];'
      f'[0:a]asplit=2[vo][vk];'
      f'[m][vk]sidechaincompress=threshold=0.02:ratio=6:attack=30:release=450:makeup=1[md];'
      f'[vo][md][1:a]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]')
run(['ffmpeg', '-v', 'error', '-y', '-i', f'{frames}/voice.wav', '-i', f'{frames}/sfx.wav', '-i', music,
     '-filter_complex', fc, '-map', '[out]', '-ar', '48000', '-c:a', 'pcm_s16le', f'{frames}/mix.wav'])

# 4) Video final
run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{frames}/f%05d.jpg', '-i', f'{frames}/mix.wav',
     '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '30',
     '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', outmp4])
print('ok', outmp4)

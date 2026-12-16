import json, subprocess, concurrent.futures as cf
def call(ep, body, out):
    for a in range(3):
        r = subprocess.run(["curl","-s","-m","600","-X","POST","https://fal.run/"+ep,"-H","Authorization: Key proxy-injected","-H","Content-Type: application/json","-d",json.dumps(body)],capture_output=True,text=True).stdout
        try:
            url = json.loads(r)["audio"]["url"]; subprocess.run(["curl","-s","-o",out,url],check=True)
            d = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",out],capture_output=True,text=True).stdout.strip()
            return out, d
        except Exception: err = r[:300]
    return out, "FALLO " + err
jobs = [
 ("fal-ai/elevenlabs/music", {"prompt": "Elegant, upbeat and modern instrumental for a beauty salon promo video: soft house groove, warm Rhodes piano, light plucked strings, gentle shimmering percussion, positive and stylish, steady energy, clean mix, no vocals.", "music_length_ms": 46000, "force_instrumental": True}, "music/m1.mp3"),
 ("fal-ai/elevenlabs/music", {"prompt": "Calm, warm and friendly instrumental background for a gentle tutorial video: soft acoustic guitar, light piano, subtle brushed percussion, relaxed lo-fi feel, reassuring and optimistic, consistent low-key energy, no vocals.", "music_length_ms": 180000, "force_instrumental": True}, "music/m2.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Soft airy cinematic whoosh transition, short and clean", "duration_seconds": 1.0, "prompt_influence": 0.5}, "sfx/whoosh.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Soft subtle smartphone screen tap click, UI interface sound", "duration_seconds": 0.5, "prompt_influence": 0.6}, "sfx/tap.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Gentle bubbly pop UI sound, pleasant", "duration_seconds": 0.5, "prompt_influence": 0.6}, "sfx/pop.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Pleasant bright success chime notification, two soft bell notes", "duration_seconds": 1.2, "prompt_influence": 0.6}, "sfx/chime.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Smartphone new email notification ding, soft", "duration_seconds": 1.0, "prompt_influence": 0.6}, "sfx/notif.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Quick light keyboard typing on a phone, a few soft taps", "duration_seconds": 1.2, "prompt_influence": 0.5}, "sfx/type.mp3"),
 ("fal-ai/elevenlabs/sound-effects/v2", {"text": "Magical soft sparkle shimmer swell, short", "duration_seconds": 1.2, "prompt_influence": 0.5}, "sfx/sparkle.mp3"),
]
with cf.ThreadPoolExecutor(9) as ex:
    for o, d in ex.map(lambda j: call(*j), jobs): print(o, d)

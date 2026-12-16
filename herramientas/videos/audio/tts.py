import json, sys, subprocess, concurrent.futures as cf
lines = json.load(open('lines.json'))
def go(k):
    speed = 1.0 if k.startswith('v1') else 0.9
    body = json.dumps({"text": lines[k], "voice": "Charlotte", "language_code": "es", "timestamps": True, "speed": speed, "stability": 0.5})
    for attempt in range(3):
        out = subprocess.run(["curl","-s","-m","180","-X","POST","https://fal.run/fal-ai/elevenlabs/tts/multilingual-v2","-H","Authorization: Key proxy-injected","-H","Content-Type: application/json","-d",body],capture_output=True,text=True).stdout
        try:
            d = json.loads(out); url = d["audio"]["url"]
            subprocess.run(["curl","-s","-o",k+".mp3",url],check=True)
            json.dump(d.get("timestamps"), open(k+".ts.json","w"))
            dur = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",k+".mp3"],capture_output=True,text=True).stdout.strip()
            return k, dur
        except Exception as e:
            err = out[:200]
    return k, "FALLO " + err
with cf.ThreadPoolExecutor(8) as ex:
    for k, d in ex.map(go, sorted(lines)):
        print(k, d)

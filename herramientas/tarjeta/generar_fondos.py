import json, sys, urllib.request, concurrent.futures as cf
EP = "https://fal.run/openai/gpt-image-2.5/flare/text-to-image"
STYLE = ("Palette strictly: ivory #f7f3e8, champagne #ede2cc, silken dune #dcc9a7, amber #b99668, golden sandstone #8a724c, deep espresso brown #362412. "
         "Luxury boutique beauty studio stationery, refined, feminine, minimal, flat front-on view of the full card surface filling the whole frame edge to edge, "
         "no table, no shadow, no mockup, no hands, no perspective. Absolutely no text, no letters, no numbers, no logos, no watermark.")
jobs = {
 "frente_a": "Background artwork for the FRONT of a premium loyalty card: deep espresso brown (#362412) textured cotton paper with a very soft vignette, "
             "delicate hand-drawn fine-line botanical sprigs (olive leaves and small blossoms) in metallic gold foil curving along the right edge and bottom right corner, "
             "a few tiny gold foil specks, generous calm empty space in the center and left for a logo. " + STYLE,
 "frente_b": "Background artwork for the FRONT of a premium loyalty card: warm champagne (#ede2cc) marble with very subtle soft gold veining, "
             "an elegant thin gold foil art-deco arch frame centered, delicate gold fine-line leaves at the base of the arch, large calm empty space inside the arch for a logo. " + STYLE,
 "dorso_a":  "Background artwork for the BACK of a premium loyalty card: plain soft ivory (#f7f3e8) cotton paper texture, mostly empty and calm, "
             "only a delicate fine-line gold foil botanical sprig in the top right corner and a very faint champagne watercolor wash in the bottom left corner. "
             "The center must stay plain for printed text and stamp boxes. " + STYLE,
 "dorso_b":  "Background artwork for the BACK of a premium loyalty card: plain warm ivory (#f7f3e8) paper with a very subtle linen texture, "
             "a thin elegant gold foil double border line inset from the edges with tiny leaf ornaments at the four corners, the whole interior plain and empty for printed text. " + STYLE,
}
def run(k):
    body = json.dumps({"prompt": jobs[k], "quality": "medium", "image_size": {"width": 1696, "height": 1104}, "output_format": "png", "num_images": 1}).encode()
    req = urllib.request.Request(EP, data=body, headers={"Authorization": "Key proxy-injected", "Content-Type": "application/json"})
    try:
        d = json.load(urllib.request.urlopen(req, timeout=600))
        url = d["images"][0]["url"]; urllib.request.urlretrieve(url, k + ".png"); return k, "ok " + str(d["images"][0].get("width")) + "x" + str(d["images"][0].get("height"))
    except Exception as e:
        return k, "ERROR " + (e.read().decode()[:300] if hasattr(e, "read") else str(e))
with cf.ThreadPoolExecutor(4) as ex:
    for k, r in ex.map(run, jobs): print(k, r)

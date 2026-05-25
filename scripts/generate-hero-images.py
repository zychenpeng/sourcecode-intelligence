#!/usr/bin/env python3
"""Generate 4 cinematic hero images for /projects showcase via GPT Image 2.

Reads OpenAI key from ~/.openai-key (Sean's SOP — never inline).
Uses openai SDK for built-in retry + long timeouts (urllib RemoteDisconnects
after ~60s on high-quality large gens).

Outputs to public/projects/heroes/{slug}.webp at 2048x1152 (16:9, GPT Image 2
sweet spot per codex). Quality 'high' for hero assets.

Usage:
    python scripts/generate-hero-images.py                      # all 4
    python scripts/generate-hero-images.py realty-match nuoju   # subset
    python scripts/generate-hero-images.py --quality medium     # faster/cheaper
"""
import argparse
import base64
import sys
import time
from pathlib import Path

from openai import OpenAI

ROOT = Path(__file__).parent.parent
OUT = ROOT / "public" / "projects" / "heroes"
OUT.mkdir(parents=True, exist_ok=True)

KEY_PATH = Path.home() / ".openai-key"
if not KEY_PATH.exists():
    print(f"FATAL: {KEY_PATH} not found.")
    sys.exit(1)

client = OpenAI(api_key=KEY_PATH.read_text().strip(), timeout=600.0, max_retries=2)

PROMPTS = {
    "realty-match": (
        "Studio photograph, single warm gold spotlight cascading from above onto a "
        "precision matte-black architectural scale model of a modern apartment tower "
        "complex on a dark plinth. Beside the model, a clean tablet device lies flat, "
        "screen on, showing a light-themed business dashboard: a sales-funnel area chart "
        "with golden line, two KPI tiles, and a small table of building units — all "
        "rendered as abstract clean UI shapes (no real text, no real numbers). Subtle "
        "reflection on the plinth surface, deep falloff into shadow on the surrounding "
        "darkness. Mood: precise, premium, controlled. 85mm lens, hard directional key "
        "light from upper right, soft fill from tablet glow. Hyperrealistic product and "
        "architecture photography, museum quality. No text. No logos. No watermarks. "
        "16:9 aspect."
    ),
    "nuoju": (
        "Warm bright editorial lifestyle photograph, casual sunny weekend afternoon scene. "
        "Three to four young friends gathered around a low wooden coffee table in a cozy "
        "modern living room, laughing genuinely mid-conversation. Casual relaxed clothing "
        "(soft sweaters, button-ups, neutral tones). One person holds up their phone "
        "toward the others, screen visible to camera, showing a clean friendly playful "
        "prediction-game UI: a soft pastel card divided into two option panels with "
        "rounded shape icons (no real text, no real numbers), small abstract avatar group "
        "in the corner. The other friends are leaning in looking at the phone with warm "
        "smiles, one pointing playfully. Soft natural daylight pouring in from a large "
        "window on camera-left, warm wood floors, plants in soft-focus background, "
        "comfortable linen cushions. Mood: warm friendship, approachable, weekend "
        "hangout, no pressure, completely non-gambling. Apple-lifestyle-ad warmth, "
        "Nordic-interior-magazine aesthetic. 35mm editorial lens, soft natural key light, "
        "gentle bokeh, fine film grain. Hyperrealistic friendly lifestyle photography. "
        "No real text on the phone UI (abstract icon shapes only). No logos. No "
        "watermarks. 16:9 aspect."
    ),
    "gorent": (
        "Cinematic editorial heritage automotive photograph, a classic British grand "
        "tourer from the late 1960s (deep British racing green or deep oxblood maroon "
        "paint, chrome accents, vintage rounded silhouette, no visible badges or "
        "emblems, no license plate) parked on a gravel driveway in front of an English "
        "country estate at golden hour. Warm late-afternoon sun rakes from camera-right "
        "across polished paintwork, casting long soft shadows across the gravel. The "
        "driver's-side door is open, revealing tan saddle-leather interior and a "
        "walnut-wood-paneled dashboard with chrome instruments. On the dashboard, a "
        "small leather-bound journal lies open, showing clean hand-drawn-style trip-log "
        "marks in abstract pen strokes (no real text). Soft warm golden lighting, "
        "distant blurred view of manicured topiary and the stone facade of the estate. "
        "Mood: heritage, restraint, old money, English-countryside-weekend, discerning "
        "collector. Magneto Classic Cars / vintage Aston Martin lookbook aesthetic, "
        "absolutely not futuristic or tech. 50mm lens, soft natural golden-hour key, "
        "fine photographic grain, subtle vignetting. Hyperrealistic editorial. No brand "
        "badges. No license plates. No text. No watermarks. 16:9 aspect."
    ),
    "buzzer": (
        "Cinematic editorial photograph in the style of a contemporary creator-economy "
        "magazine cover. A vibrant wide-angle composition showing a curated gallery of "
        "five to six stylized AI creator portraits arranged in a dynamic display — each "
        "portrait distinctly different in personality and aesthetic (one warm golden-lit "
        "fashion editorial, one cool cyan tech-aesthetic, one playful illustrated pop-art "
        "character, one cinematic gritty documentary style, one bright sunset-lit "
        "lifestyle portrait, one ethereal violet-lit dreamy portrait). The portraits "
        "appear rendered on premium gallery display frames or holographic floating "
        "frames of varying sizes at varying depths, each with its own subtle ambient "
        "under-lighting matching its mood. In the foreground center-right, a single "
        "silhouette of a person stands observing the gallery, back partially to camera, "
        "their figure rim-lit by the colored ambient glow. Mood: vibrant marketplace of "
        "AI creators, Marvel-Universe-meets-Times-Square-gallery, multi-creator economy, "
        "discovery and possibility. Multi-color ambient lighting, soft volumetric haze, "
        "depth-of-field on background frames. 35mm cinematic, slight wide angle. "
        "Hyperrealistic editorial photography. No real text on any frame (use abstract "
        "compositional shapes if needed). No logos. No watermarks. 16:9 aspect."
    ),
}


def generate(slug: str, prompt: str, size: str, quality: str) -> Path | None:
    print(f"[{slug}] generating @ {size} quality={quality}...", flush=True)
    t0 = time.time()
    try:
        result = client.images.generate(
            model="gpt-image-2",
            prompt=prompt,
            size=size,
            quality=quality,
            output_format="webp",
            n=1,
        )
    except Exception as e:
        print(f"[{slug}] FAILED after {time.time()-t0:.1f}s: {type(e).__name__}: {e}", flush=True)
        return None

    elapsed = time.time() - t0
    img = result.data[0]
    out_path = OUT / f"{slug}.webp"

    if img.b64_json:
        out_path.write_bytes(base64.b64decode(img.b64_json))
    elif getattr(img, "url", None):
        import urllib.request
        with urllib.request.urlopen(img.url, timeout=120) as r:
            out_path.write_bytes(r.read())
    else:
        print(f"[{slug}] no image data in response", flush=True)
        return None

    size_kb = out_path.stat().st_size // 1024
    usage = getattr(result, "usage", None)
    tok = usage.total_tokens if usage else "n/a"
    print(f"[{slug}] OK {out_path.name} ({size_kb}KB, {elapsed:.1f}s, tokens={tok})", flush=True)
    return out_path


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("slugs", nargs="*", help="subset (default: all)")
    parser.add_argument("--quality", default="high", choices=["low", "medium", "high", "auto"])
    parser.add_argument("--size", default="2048x1152", help="GPT Image 2 supports up to 3840x2160 (16:9)")
    args = parser.parse_args()

    targets = args.slugs or list(PROMPTS.keys())
    unknown = [t for t in targets if t not in PROMPTS]
    if unknown:
        print(f"unknown slugs: {unknown}. valid: {list(PROMPTS.keys())}")
        return 1

    results = {}
    for slug in targets:
        results[slug] = generate(slug, PROMPTS[slug], args.size, args.quality)

    print("\n=== summary ===")
    for slug, path in results.items():
        print(f"  {'OK  ' if path else 'FAIL'} {slug}" + (f" -> {path}" if path else ""))
    return 0 if all(results.values()) else 2


if __name__ == "__main__":
    sys.exit(main())

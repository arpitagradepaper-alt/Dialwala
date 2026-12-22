import asyncio, json, os, re
import edge_tts

VOICES = {"ai": "bn-IN-TanishaaNeural", "user": "bn-IN-BashkarNeural"}

def key(lines):
    h = 0
    for c in "".join(t for _, t in lines):
        h = (h * 31 + ord(c)) & 0xFFFFFFFF
    return h

def find():
    for path in ("src/data/samples.js", "src/components/AudioBits.jsx"):
        text = open(path, encoding="utf-8-sig").read()
        for m in re.finditer(r'lang: "Bengali".*?lines: (\[\[.*?\]\])', text, re.S):
            yield json.loads(m.group(1))

async def speak(text, voice):
    for attempt in range(5):
        try:
            data = b""
            async for part in edge_tts.Communicate(text, voice, rate="-5%").stream():
                if part["type"] == "audio":
                    data += part["data"]
            await asyncio.sleep(5)
            return data
        except Exception:
            if attempt == 4:
                raise
            print("Service busy, 60 second wait...")
            await asyncio.sleep(60)

async def main():
    os.makedirs("public/audio", exist_ok=True)
    for lines in find():
        name = f"public/audio/bn-{key(lines)}.mp3"
        if os.path.exists(name):
            continue
        data = b""
        for who, text in lines:
            data += await speak(text, VOICES[who])
        with open(name, "wb") as f:
            f.write(data)
        print("Saved", name)

asyncio.run(main())

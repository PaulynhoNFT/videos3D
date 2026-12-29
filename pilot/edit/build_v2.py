import subprocess, time, re

# (start, end, text) phrase timings from silencedetect speech segments per scene
phrases = [
 (0.57,2.62,"What if your phone battery\nwas your life bar?"),
 (3.66,5.40,"I woke up at 100%."),
 (6.15,9.33,"Then I opened my phone..."),
 (10.39,12.46,"Every scroll drained me."),
 (12.74,14.71,"Ten videos later,\nI was at 60%..."),
 (15.23,19.41,"and I could barely\nkeep my eyes open."),
 (20.38,23.09,"At 30%, my legs went slow."),
 (23.09,25.54,"At 20%, my voice\nstarted lagging."),
 (25.86,29.37,"I needed a charger. Fast."),
 (30.37,32.78,"I plugged in\nand felt amazing."),
 (33.17,34.80,"90%!"),
 (35.22,36.12,"Then I saw the problem..."),
 (36.37,37.95,"the cable was\nthree feet long."),
 (40.31,42.20,"Airplane mode on."),
 (42.20,45.00,"Battery saved.\nEnergy back."),
 (45.00,49.80,"So tell me...\nwhat rule should hit me next?"),
]

def ts(t):
    h=int(t//3600); m=int(t%3600//60); s=t%60
    return f"{h}:{m:02d}:{s:05.2f}"

def karaoke(start,end,text):
    # split keeping line breaks; distribute time by word length
    tokens = re.findall(r"\S+|\n", text)
    words=[t for t in tokens if t!="\n"]
    weights=[max(len(w),2) for w in words]
    total=sum(weights); dur=end-start
    out=""; wi=0
    for tok in tokens:
        if tok=="\n":
            out+=r"\N"; continue
        k=max(int(round(dur*weights[wi]/total*100)),5); wi+=1
        out+=r"{\k%d}%s " % (k,tok)
    return out.strip()

ass = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,DejaVu Sans,58,&H0000FFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,4,1,2,60,60,180,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
for s,e,t in phrases:
    ass += f"Dialogue: 0,{ts(s)},{ts(e)},Default,,0,0,0,,{karaoke(s,e,t)}\n"
open("edit/subs-v2.ass","w").write(ass)

scenes=[
 ("scenes/media-generation-scene01-hook-0-59843c95-c6a1-4d09-9861-859ba8b5c2dd.mp4",100,"0x37e05a",""),
 ("scenes/media-generation-scene02-drain-0-64a7630d-8a39-4312-90e1-78ac2146bb8b.mp4",60,"0xb7e037","crop=iw/1.14:ih/1.14:(iw-iw/1.14)/2:ih-ih/1.14,"),
 ("scenes/media-generation-scene03-charger-hunt-redo-v2-0-25e1e2b7-4d08-42b4-9c1e-23678670aab7.mp4",20,"0xe03a2f",""),
 ("scenes/media-generation-scene04-short-cable-redo-0-11f2b9b3-fc05-49ec-b084-8e4a23ae889a.mp4",90,"0x37e05a",""),
 # scene 5: drop 1.2s plain-background opening, slow remaining video to fill 10s, audio untouched
 ("scenes/media-generation-scene05-airplane-mode-0-dca0bd7a-e6fd-44ad-bfe8-30549fd0736c.mp4",100,"0x37e05a","trim=start=1.2,setpts=(PTS-STARTPTS)*1.1364,"),
]
font="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
inputs=[]; filters=[]
for i,(f,pct,color,pre) in enumerate(scenes):
    inputs += ["-i",f]
    w=int(776*pct/100)
    filters.append(f"[{i}:v]{pre}scale=1080:1920:flags=lanczos,fps=30,trim=0:10,setpts=PTS-STARTPTS,drawbox=x=140:y=60:w=800:h=64:color=white@0.92:t=6,drawbox=x=152:y=72:w={w}:h=40:color={color}@0.95:t=fill,drawbox=x=944:y=76:w=18:h=32:color=white@0.92:t=fill,drawtext=expansion=none:fontfile={font}:text='BATTERY {pct}%':x=140:y=132:fontsize=46:fontcolor=white:borderw=3:bordercolor=black,setsar=1[v{i}]")
    filters.append(f"[{i}:a]aresample=48000,atrim=0:10,asetpts=PTS-STARTPTS[a{i}]")
fc=";".join(filters)+";"+"".join(f"[v{i}][a{i}]" for i in range(5))+f"concat=n=5:v=1:a=1[vcat][acat];[vcat]ass=edit/subs-v2.ass[vout];[acat]loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
cmd=["ffmpeg","-y","-v","error",*inputs,"-filter_complex",fc,"-map","[vout]","-map","[aout]","-c:v","libx264","-preset","fast","-crf","20","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart","what-if-phone-battery-life-bar-pilot-v2.mp4"]
t=time.time(); subprocess.run(cmd,check=True); print(f"render_seconds={time.time()-t:.1f}")

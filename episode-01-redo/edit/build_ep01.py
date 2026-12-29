import subprocess, time, re, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# phrase timings from silencedetect speech segments per scene (global seconds)
phrases = [
 (0.03,2.37,"What if your phone battery\nwas your life bar?"),
 (4.55,6.52,"I woke up at 100%."),
 (7.76,9.30,"Then I opened my phone..."),
 (10.48,11.88,"Every scroll drained me."),
 (12.62,14.98,"Ten videos later,\nI was at 60%..."),
 (15.87,17.64,"and I could barely\nkeep my eyes open."),
 (20.05,22.29,"At 30%, my legs went slow."),
 (22.60,26.10,"At 20%, my voice\nstarted lagging."),
 (26.89,29.56,"I needed a charger. Fast."),
 (30.05,33.31,"I plugged in\nand felt amazing."),
 (33.65,34.29,"90%!"),
 (34.60,35.96,"Then I saw the problem..."),
 (35.96,39.42,"the cable was\nthree feet long."),
 (40.10,41.15,"Airplane mode on."),
 (42.46,45.33,"Battery saved.\nEnergy back."),
 (45.84,49.62,"So tell me...\nwhat rule should hit me next?"),
]
def ts(t):
    return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
def karaoke(start,end,text):
    tokens=re.findall(r"\S+|\n",text); words=[t for t in tokens if t!="\n"]
    weights=[max(len(w),2) for w in words]; total=sum(weights); dur=end-start
    out=""; wi=0
    for tok in tokens:
        if tok=="\n": out+=r"\N"; continue
        k=max(int(round(dur*weights[wi]/total*100)),5); wi+=1
        out+=r"{\k%d}%s " % (k,tok)
    return out.strip()
ass="""[Script Info]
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
    ass+=f"Dialogue: 0,{ts(s)},{ts(e)},Default,,0,0,0,,{karaoke(s,e,t)}\n"
open("edit/subs-ep01.ass","w").write(ass)

scenes=[
 ("scenes/media-generation-scene01-hook-block-0-dd1627d0-bfb1-42f2-b080-b0e6748416ad.mp4",100,"0x37e05a"),
 ("scenes/media-generation-scene02-drain-block-0-df909c7a-a1c1-4cec-9a25-a558d1e459cf.mp4",60,"0xb7e037"),
 ("scenes/media-generation-scene03-charger-hunt-block-0-035d3c93-c840-4253-be39-31109ca0d996.mp4",20,"0xe03a2f"),
 ("scenes/media-generation-scene04-short-cable-block-0-d7be1cdb-d912-4e22-ac36-9b43f3c2cc78.mp4",90,"0x37e05a"),
 ("scenes/media-generation-scene05-airplane-mode-block-0-b045feb9-8438-4ff9-9caf-b2515d20c950.mp4",100,"0x37e05a"),
]
font="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
zooms=[1.0,1.38,1.16,1.52,1.22,1.44]  # punch-in every ~1.67s inside each scene (US target ~1.5s)
inputs=[]; filters=[]
for i,(f,pct,color) in enumerate(scenes):
    inputs+=["-i",f]
    pre="trim=start=0.6,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.6," if i==0 else ""  # voice at 0.0s: drop 0.6s silent head of scene 1
    filters.append(f"[{i}:v]{pre}fps=30,trim=0:10,setpts=PTS-STARTPTS,split=6" + "".join(f"[s{i}_{j}]" for j in range(6)))
    for j,z in enumerate(zooms):
        filters.append(f"[s{i}_{j}]trim={j*10/6:.3f}:{(j+1)*10/6:.3f},setpts=PTS-STARTPTS,crop=iw/{z}:ih/{z}:(iw-iw/{z})/2:(ih-ih/{z})*0.22,scale=1080:1920:flags=lanczos,setsar=1[p{i}_{j}]")
    w=int(776*pct/100)
    filters.append("".join(f"[p{i}_{j}]" for j in range(6)) +
        f"concat=n=6:v=1:a=0,drawbox=x=140:y=60:w=800:h=64:color=white@0.92:t=6,drawbox=x=152:y=72:w={w}:h=40:color={color}@0.95:t=fill,drawbox=x=944:y=76:w=18:h=32:color=white@0.92:t=fill,drawtext=expansion=none:fontfile={font}:text='BATTERY {pct}%':x=140:y=132:fontsize=46:fontcolor=white:borderw=3:bordercolor=black[v{i}]")
    apre="atrim=start=0.6,asetpts=PTS-STARTPTS,apad=pad_dur=0.6," if i==0 else ""
    filters.append(f"[{i}:a]{apre}aresample=48000,atrim=0:10,asetpts=PTS-STARTPTS[a{i}]")
fc=";".join(filters)+";"+"".join(f"[v{i}][a{i}]" for i in range(5))+"concat=n=5:v=1:a=1[vcat][acat];[vcat]ass=edit/subs-ep01.ass[vout];[acat]loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
cmd=["ffmpeg","-y","-v","error",*inputs,"-filter_complex",fc,"-map","[vout]","-map","[aout]","-c:v","libx264","-preset","fast","-crf","20","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart","what-if-phone-battery-life-bar-ep01-block.mp4"]
t=time.time(); subprocess.run(cmd,check=True); print(f"render_seconds={time.time()-t:.1f}")

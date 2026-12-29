import subprocess, time
scenes=[
 ("scenes/media-generation-scene01-hook-0-59843c95-c6a1-4d09-9861-859ba8b5c2dd.mp4",100,"0x37e05a"),
 ("scenes/media-generation-scene02-drain-0-64a7630d-8a39-4312-90e1-78ac2146bb8b.mp4",60,"0xb7e037"),
 ("scenes/media-generation-scene03-charger-hunt-0-08c16616-e782-4b5a-b63c-ac35fac6db3f.mp4",20,"0xe03a2f"),
 ("scenes/media-generation-scene04-short-cable-redo-0-11f2b9b3-fc05-49ec-b084-8e4a23ae889a.mp4",90,"0x37e05a"),
 ("scenes/media-generation-scene05-airplane-mode-0-dca0bd7a-e6fd-44ad-bfe8-30549fd0736c.mp4",100,"0x37e05a"),
]
font="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
inputs=[]; filters=[]
for i,(f,pct,color) in enumerate(scenes):
    inputs += ["-i",f]
    w=int(776*pct/100)
    filters.append(f"[{i}:v]scale=1080:1920:flags=lanczos,fps=30,drawbox=x=140:y=60:w=800:h=64:color=white@0.92:t=6,drawbox=x=152:y=72:w={w}:h=40:color={color}@0.95:t=fill,drawbox=x=944:y=76:w=18:h=32:color=white@0.92:t=fill,drawtext=expansion=none:fontfile={font}:text='BATTERY {pct}%':x=140:y=132:fontsize=46:fontcolor=white:borderw=3:bordercolor=black,setsar=1[v{i}]")
    filters.append(f"[{i}:a]aresample=48000,atrim=0:10,asetpts=PTS-STARTPTS[a{i}]")
fc=";".join(filters)+";"+"".join(f"[v{i}][a{i}]" for i in range(5))+f"concat=n=5:v=1:a=1[vcat][acat];[vcat]ass=edit/subs.ass[vout];[acat]loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
cmd=["ffmpeg","-y","-v","error",*inputs,"-filter_complex",fc,"-map","[vout]","-map","[aout]","-c:v","libx264","-preset","medium","-crf","19","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart","what-if-phone-battery-life-bar-pilot.mp4"]
t=time.time(); subprocess.run(cmd,check=True); print(f"render_seconds={time.time()-t:.1f}")

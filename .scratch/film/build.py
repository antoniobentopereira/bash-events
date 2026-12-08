import subprocess, json, os
C='/home/claude/clips'
# (clip, in, duration, keep_clip_audio, clip_audio_gain)
shots=[
 ('S01',0.3,3.5,True,0.6),('S02',0.5,4.0,False,0),('S03',0.3,4.5,True,0.5),
 ('S04',0.0,5.0,False,0),('S05',0.0,5.5,False,0),
 ('S06',0.2,4.5,True,0.35),('S07',0.3,4.5,True,0.3),('S08',0.0,5.0,False,0),
 ('S10',0.0,6.0,True,0.6),
 ('S11',0.0,5.5,False,0),('S12',0.0,5.5,False,0),
 ('S13',0.0,5.0,False,0),('S14',0.0,5.0,False,0),('S15',0.0,5.0,True,0.35),
 ('S16',0.0,5.0,True,0.3),('S17',0.0,5.0,True,0.45),('S18',0.0,5.0,True,2.2),('S19',0.0,5.0,True,0.4),
 ('S20',0.0,4.0,False,0),
]
XF=0.35  # crossfade between every shot
# narrator line start times (s) on the final timeline
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).strip())
# timeline: each shot starts at prev_start+prev_dur-XF
starts=[];t=0
for s in shots: starts.append(t); t+=s[2]-XF
total=t+XF
beat={1:'S01',2:'S04',3:'S06',4:'S10',5:'S11',6:'S13',7:'S16',8:'S20'}
st={s[0]:x for s,x in zip(shots,starts)}
vo={};prev_end=0
for j in range(1,9):
    vo[j]=max(st[beat[j]]+0.4,prev_end+0.3); prev_end=vo[j]+dur(f'{C}/vo/{j}.mp3')
print('vo',{k:round(v,2) for k,v in vo.items()}, 'vo7 end', round(vo[7]+dur(f'{C}/vo/7.mp3'),2))
print('total',round(total,2)); print({s[0]:round(st,2) for s,st in zip(shots,starts)})
json.dump({'juliana_offset':1.5,'starts':{s[0]:st for s,st in zip(shots,starts)},'vo':vo,'total':total},open('/home/claude/edit/timeline.json','w'))
inputs=[];fc=[]
for i,(n,a,d,ka,g) in enumerate(shots):
    inputs+=['-ss',str(a),'-t',str(d),'-i',f'{C}/{n}.mp4']
    fc.append(f'[{i}:v]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=25,format=yuv420p,setsar=1[v{i}]')
# video xfade chain
prev='v0';off=0
for i in range(1,len(shots)):
    off+=shots[i-1][2]-XF
    fc.append(f'[{prev}][v{i}]xfade=transition=fade:duration={XF}:offset={off:.3f}[x{i}]'); prev=f'x{i}'
fc.append(f'[{prev}]fade=t=in:st=0:d=0.4,fade=t=out:st={total-0.8:.2f}:d=0.8[vout]')
# clip audio, placed at its start time
n=len(shots); amix=[]
for i,(nm,a,d,ka,g) in enumerate(shots):
    has=subprocess.run(['ffprobe','-v','error','-select_streams','a','-show_entries','stream=index','-of','csv=p=0',f'{C}/{nm}.mp4'],capture_output=True,text=True).stdout.strip()
    if ka and has:
        ms=int(starts[i]*1000)
        fc.append(f'[{i}:a]aresample=48000,afade=t=in:d=0.3,afade=t=out:st={d-0.4}:d=0.4,volume={g},adelay={ms}|{ms}[ca{i}]'); amix.append(f'[ca{i}]')
# voiceover inputs
k=n
vo_lbls=[]
for j in range(1,9):
    inputs+=['-i',f'{C}/vo/{j}.mp3']
    ms=int(vo[j]*1000)
    fc.append(f'[{k}:a]aresample=48000,volume=1.6,adelay={ms}|{ms}[vo{j}]'); vo_lbls.append(f'[vo{j}]'); k+=1
fc.append(''.join(vo_lbls)+f'amix=inputs=8:normalize=0,apad,atrim=0:{total:.2f}[vomix]')
fc.append('[vomix]asplit=2[vo_main][vo_sc]')
# music: first 23.5 s, then the full 66 s track, joined with a 1.5 s crossfade
inputs+=['-i',f'{C}/music.mp3','-i',f'{C}/music.mp3']
m1,m2=k,k+1
fc.append(f'[{m1}:a]atrim=0:25,aresample=48000[mA]')
fc.append(f'[{m2}:a]aresample=48000[mB]')
fc.append(f'[mA][mB]acrossfade=d=1.5[mus0]')
fc.append(f'[mus0]atrim=0:{total:.2f},volume=0.55,afade=t=in:d=1,afade=t=out:st={total-2.5:.2f}:d=2.5[mus1]')
fc.append('[mus1][vo_sc]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[musd]')
fc.append(''.join(amix)+f'[musd][vo_main]amix=inputs={len(amix)+2}:normalize=0,alimiter=limit=0.9,atrim=0:{total:.2f}[aout]')
open('/home/claude/edit/fc.txt','w').write(';\n'.join(fc))
cmd=['ffmpeg','-y','-loglevel','error']+inputs+['-filter_complex_script','/home/claude/edit/fc.txt','-map','[vout]','-map','[aout]','-c:v','libx264','-preset','slow','-crf','23','-maxrate','1800k','-bufsize','3600k','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart','-t',f'{total:.2f}','/home/claude/edit/bash-film.mp4']
open('/home/claude/edit/cmd.json','w').write(json.dumps(cmd))

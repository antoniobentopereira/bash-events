import json,subprocess
C='/home/claude/clips'; tl=json.load(open('timeline.json'))
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).strip())
lines={1:["In 2035, your agent can plan any event in seconds.","But the world it has to hire is still offline."],
2:["Agents are only as good as what they can see, hold and pay.","So they come to Bash."],
3:["A birthday. A company summit in three cities.","A festival for forty thousand. One brief, and the plan is there."],
4:["See the party before it exists.","Every stage, every exit, every amp, checked."],
5:["Thirty-eight thousand venues and suppliers,","verified in person, with live calendars and real prices."],
6:["One standard contract. Money held safely, released at every milestone.","Suppliers get paid on time, and finally run their business in one place."],
7:["Because events are made by people, for people.","From a birthday to a stadium, every event on Bash has a person who answers for it."],
8:["AI plans. Bash makes it real."]}
def ts(t):
    h=int(t//3600);m=int(t%3600//60);s=t%60
    return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)):03d}".replace(',1000',',999')
cues=[]
for j,parts in lines.items():
    st=float(tl['vo'][str(j)]); d=dur(f'{C}/vo/{j}.mp3')
    w=[len(p) for p in parts]; t=st
    for p,n in zip(parts,w):
        dd=d*n/sum(w); cues.append((t,t+dd-0.05,p)); t+=dd
jst=float(tl['starts']['S18'])+float(tl.get('juliana_offset',1.0))
cues.append((jst,jst+2.2,"[In Portuguese] I'm here, the party goes on."))
cues.sort()
open('bash-film.en.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{txt}\n" for i,(a,b,txt) in enumerate(cues)))
print(open('bash-film.en.srt').read()[:600])

import json,subprocess
m=json.load(open('moc.json'));T=json.load(open('tl.json'))['dur'];M=m['M'];C=m['C']
E=[('tram',0,.6),('roi',C[1][0]-.25,.45),('vo_tay',M[4]+.2,.25),('lap_lanh',M[4]+.3,.45),('lap_lanh',m['chup'],.5),('giay',m['in'],.55),('lap_lanh',M[15]+.35,.45),('roi',C[17][0]-.1,.3)]+[('gio',t-.15,.3) for t in m['T'][2:]]+[('giay',x,.2) for x in m['doc']]
cmd=['ffmpeg','-v','error','-y','-i','giong.wav','-i','nhac2.wav'];f="[0]loudnorm=I=-16:TP=-2,aresample=48000,asplit=2[g][k];[1]aresample=48000,aformat=channel_layouts=stereo,volume='if(lt(t,%s),0.1,0.45)':eval=frame[n];[n][k]sidechaincompress=threshold=0.03:ratio=6:attack=60:release=400[nn];[g]aformat=channel_layouts=stereo[gg];"%C[1][0]
for i,(n,t,v) in enumerate(E): cmd+=['-i',f'hu/{n}.wav'];f+=f'[{i+2}]aformat=channel_layouts=stereo,volume={v},adelay={int(max(t,0)*1000)}:all=1[e{i}];'
f+='[gg][nn]'+''.join(f'[e{i}]' for i in range(len(E)))+f'amix={len(E)+2}:normalize=0:duration=longest,atrim=0:{T},afade=t=out:st={T-1.4}:d=1.4,loudnorm=I=-15:TP=-1.5,aresample=48000[o]'
subprocess.run(cmd+['-filter_complex',f,'-map','[o]','tieng.wav'],check=True)

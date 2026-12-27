import json,subprocess
m=json.load(open('moc.json'));T=json.load(open('tl.json'))['dur'];M=m['M'];C=m['C']
E=[('tram',C[1][0]-.1,.45),('gio',M[3]-.15,.6),('lap_lanh',C[3][0]+.55,.5),('roi',m['em'],.35),('lap_lanh',m['em']+.1,.35)]+[('gio',x-.2,.45) for x in m['b5']]+[('giay',m['a3']+.1,.5),('gio',M[7],.4),('vo_tay',m['KT']-.1,.35),('lap_lanh',M[8]+.4,.45)]
cmd=['ffmpeg','-v','error','-y','-i','giong.wav','-i','nhac.wav'];f=f"[0]aresample=48000,loudnorm=I=-16:TP=-2,aresample=48000,asplit=2[g][k];[1]aresample=48000,aformat=channel_layouts=stereo,volume='if(lt(t,{M[3]}),0.22,0.5)':eval=frame[n];[n][k]sidechaincompress=threshold=0.03:ratio=6:attack=60:release=450[nn];[g]aformat=channel_layouts=stereo[gg];"
for i,(n,t,v) in enumerate(E): cmd+=['-i',f'hu/{n}.wav'];f+=f'[{i+2}]aformat=channel_layouts=stereo,volume={v},adelay={int(t*1000)}:all=1[e{i}];'
f+='[gg][nn]'+''.join(f'[e{i}]' for i in range(len(E)))+f'amix={len(E)+2}:normalize=0:duration=longest,atrim=0:{T},afade=t=out:st={T-1.6}:d=1.6,loudnorm=I=-15:TP=-1.5,aresample=48000[o]'
subprocess.run(cmd+['-filter_complex',f,'-map','[o]','tieng.wav'],check=True)

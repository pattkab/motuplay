// Original four-part arrangements, scheduled on the audio clock for steady timing.
;(()=>{
 const audio=window.MotuAudio
 if(!audio)return
 const slug=location.pathname.split('/').filter(Boolean).pop()
 // tempo, tonic (MIDI), mode, rhythm, melodic phrase
 const scores={
  'boda-rush':[122,40,1,2,'0247325102453475'],
  'highway-rush':[134,38,1,1,'0474542704321254'],
  'tiny-wheels':[114,43,0,2,'0425314205437214'],
  'monster-stunts':[139,38,1,1,'0045624700245204'],
  'star-patrol':[126,37,1,1,'0374321403747653'],
  'safari-rush':[118,45,0,2,'0472354501243754'],
  'penalty-kings':[112,40,1,2,'0242457103214521'],
  'basketball-blitz':[98,41,1,1,'4024347102154201'],
  'street-food-tycoon':[106,43,0,2,'0245134203574531'],
  'honey-shift':[79,41,0,0,'2404354104312431'],
  'seed-duel':[86,38,0,2,'0243145321045210'],
  'word-safari':[77,45,0,0,'4210354121054213'],
  'bubble-pop':[97,43,0,2,'0475023412453201'],
  'block-mania':[91,39,0,0,'2410432145310124'],
  'traffic-tangle':[93,40,1,0,'0412532154201432'],
  'arrow-escape':[82,42,1,0,'4201354212743201'],
  'fruit-merge':[89,41,0,0,'1342453102574321'],
  'sort-master':[75,43,0,0,'0241354253201234'],
  'capital-flight':[83,38,0,0,'0457243514532041']
 }
 const [tempo,root,minor,style,phrase]=scores[slug]||scores['tiny-wheels']
 const steps=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]
 const hz=n=>440*2**((root+12*Math.floor(n/7)+steps[n%7]-69)/12)
 let clock=0,kit
 function note(freq,time,length,volume,type='sine',fall=0,pan=0){
   const c=audio.ctx,o=c.createOscillator(),g=c.createGain()
   o.type=type;o.frequency.setValueAtTime(freq,time)
   if(fall)o.frequency.exponentialRampToValueAtTime(fall,time+length*.65)
   g.gain.setValueAtTime(.0001,time);g.gain.exponentialRampToValueAtTime(volume,time+.009)
   g.gain.exponentialRampToValueAtTime(.0001,time+length)
   o.connect(g)
   if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(audio.musicGain)}
   else g.connect(audio.musicGain)
   o.start(time);o.stop(time+length+.01)
 }
 function brush(t,accent){
   const c=audio.ctx
   if(!kit){
     kit=c.createBuffer(1,Math.floor(c.sampleRate*.15),c.sampleRate)
     const a=kit.getChannelData(0);for(let j=0;j<a.length;j++)a[j]=(Math.random()*2-1)*(1-j/a.length)**4
   }
   const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain()
   src.buffer=kit;filter.type='highpass';filter.frequency.value=accent?1350:6300
   gain.gain.value=accent?.065:.029;src.playbackRate.value=accent?1:1.95
   src.connect(filter);filter.connect(gain);gain.connect(audio.musicGain);src.start(t)
 }
 function tick(i,t){
   const bar=Math.floor(i/16),beat=i%16,chord=(minor?[0,5,2,6,0,3,5,4]:[0,4,5,3,0,2,3,4])[bar%8]
   if(!beat){
     for(const n of [7,9,11])note(hz(chord+n),t+(n-7)*.028,2.25,.046,'sine',0,(n-9)*.24)
   }
   if(!beat||beat===8||style&&beat===14)note(hz(chord+(beat===14?4:0)),t,.61,.095,'triangle')
   if((style===2?[0,3,6,8,11,14]:style?[0,2,6,8,10,12,15]:[0,6,10,14]).includes(beat)){
     const degree=+phrase[(Math.floor(i/2)+bar*3)%16]
     const f=hz(7+degree+(bar%4===3?0:7))
     note(f,t,style?.46:1.2,.058,style===1?'triangle':'sine')
     note(f*2.005,t,.17,.016)
     if(bar%2)note(f,t+.23,.42,.019,'sine',0,.42)
   }
   if(style){
     if(beat%8===0||beat===(style===2?11:6))note(132,t,.23,.14,'sine',43)
     if(beat%4===2||beat%8===4)brush(t,beat%8===4)
     if(style===2&&[3,7,13].includes(beat))note(350,t,.116,.075,'sine',163)
   }
 }
 audio._tickBGM=function(){
   const c=this.ctx
   if(!c)return
   const playing=slug==='star-patrol'?mode==='playing':typeof state==='string'?state==='playing':typeof gameState==='string'?gameState==='Playing':true
   if(!document.hidden&&!this.isMuted&&!window.MotuShell?.isPaused&&playing&&c.state==='running'){
     if(!this._bgmStep||clock<c.currentTime)clock=c.currentTime+.02
     while(clock<c.currentTime+.14){
       tick(this._bgmStep++,clock);clock+=15/tempo
     }
   }else clock=0
   this._bgmTimer=setTimeout(()=>this._tickBGM(),65)
 }
 const compact=!window.MotuShell
 function toggle(){
   audio.init();const muted=audio.toggleMute();window.MotuShell?.updateAudioIcon(muted)
   if(compact)button.textContent=muted?'Sound off':'Sound on'
 }
 let button
 if(compact){
   button=document.createElement('button');audio.loadSettings()
   button.textContent=audio.isMuted?'Sound off':'Sound on';button.setAttribute('aria-label','Toggle sound (M)')
   button.style.cssText='position:fixed;bottom:5px;right:5px;z-index:10;font:600 11px system-ui;padding:7px;border-radius:20px;background:#071427dc;color:#fff'
   button.onclick=toggle;document.body.append(button)
   function start(e){if(e.target!==button){audio.startBGM();if(e.type==='pointerdown'||e.key==='Enter')audio.playClick()}}
   addEventListener('pointerdown',start);addEventListener('keydown',e=>{if(!e.repeat)start(e)})
 }
 addEventListener('keydown',e=>{
   if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&slug!=='word-safari'){toggle();e.preventDefault()}
 })
})()

// All cues go through the player's effects slider, independently of music.
;(()=>{
 const a=window.MotuAudio
 if(!a)return
 function cue(f,shape,duration,t=0,finish=f){
   a.ensureContext()
   if(!a.ctx||a.isMuted)return
   const c=a.ctx,o=c.createOscillator(),amp=c.createGain(),start=c.currentTime+t
   o.type=shape;o.frequency.setValueAtTime(f,start);o.frequency.exponentialRampToValueAtTime(finish,start+duration)
   amp.gain.setValueAtTime(.0001,start);amp.gain.linearRampToValueAtTime(.135,start+.006)
   amp.gain.exponentialRampToValueAtTime(.0001,start+duration)
   o.connect(amp);amp.connect(a.sfxGain);o.start(start);o.stop(start+duration+.01)
 }
 a.playTone=(f,shape='sine',d=.12)=>cue(f,shape,d)
 a.playWaterDrop=()=>{cue(484,'sine',.21,0,1160);cue(710,'sine',.18,.105,1330)}
 a.playSuccess=()=>[440,554,659,880].forEach((f,i)=>cue(f,'triangle',.29,i*.065))
 a.playScore=()=>[587,880,1175].forEach((f,i)=>cue(f,'sine',.2,i*.06))
})()

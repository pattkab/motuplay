// Keyboard adapter for games hosted on their own or within MotuPlay.
const MPKeys=(()=>{
 const slug=location.pathname.split('/').filter(Boolean).find((v,i,a)=>a[i-1]==='playables')||document.querySelector('meta[name="motuplay:game-id"]')?.content
 const id=x=>document.getElementById(x)
 const clamp=(x,n)=>Math.min(n,Math.max(x,0))
 const wrap=(x,n)=>(x%n+n)%n
 const k={x:slug==='penalty-kings'?480:0,y:slug==='penalty-kings'?195:0,i:0,vx:480,vy:855,active:false}
 k.cursor=(c,x,y,r)=>{
   c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.strokeStyle='#0b1834';c.lineWidth=6;c.stroke()
   c.lineWidth=3;c.strokeStyle='#dbff66';c.stroke();c.restore()
 }
 k.mark=c=>{
   if(!k.active||state!=='playing')return
   switch(slug){
     case 'traffic-tangle':{
       const v=vehicles[k.i%vehicles.length];if(!v)return
       k.cursor(c,OFFSET+(v.x+.5)*CELL,OFFSET+(v.y+.5)*CELL,19);break
     }
     case 'arrow-escape':k.cursor(c,offset+(k.x+.5)*cellSize,offset+(k.y+.5)*cellSize,cellSize*.41);break
     case 'sort-master':k.cursor(c,(canvas.width+60)/(tubes.length+1)*(1+k.i%tubes.length)-30,112,16);break
     case 'word-safari':{const node=dialLetterNodes[k.i%dialLetterNodes.length];if(node)k.cursor(c,node.x,node.y,32)}
   }
 }
 const enabled=()=>Array.from(document.querySelectorAll('button:not([disabled])')).filter(el=>el.getClientRects().length)
 function focusBoard(dx,dy){
   const list=enabled(),cur=document.activeElement
   if(!list.includes(cur)){list[0]?.focus();return}
   const center=b=>{const a=b.getBoundingClientRect();return [a.x+a.width/2,a.y+a.height/2]}
   const [x,y]=center(cur)
   const score=b=>{const [u,v]=center(b),along=(u-x)*dx+(v-y)*dy
     return along>1?along+Math.abs((u-x)*dy-(v-y)*dx)*1.5:Infinity}
   const to=list.sort((a,b)=>score(a)-score(b))[0]
   if(to&&isFinite(score(to)))to.focus()
 }
 const point=(x,y)=>{const r=canvas.getBoundingClientRect();return {clientX:r.left+x*r.width/canvas.width,clientY:r.top+y*r.height/canvas.height}}
 addEventListener('pointerdown',()=>k.active=false)
 addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return
   const key=e.key.toLowerCase(),dx=Number(key==='arrowright')-Number(key==='arrowleft'),dy=Number(key==='arrowdown')-Number(key==='arrowup')
   const go=key==='enter'||key===' ',arrow=!!(dx||dy)
   if(key==='f'&&slug!=='word-safari'){
     e.preventDefault();if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{});return
   }
   if(slug==='star-patrol'){
     if(key==='enter'||key==='p'){e.preventDefault();if(!e.repeat)toggle()}
     return
   }
   if(['seed-duel','honey-shift','capital-flight'].includes(slug)){
     if(arrow){e.preventDefault();focusBoard(dx,dy)}
     else if(go&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();enabled()[0]?.click()}
     else if(slug==='honey-shift'&&key==='u')id('undo').click()
     else if(slug==='capital-flight'&&/^[1-4]$/.test(key))id('options').children[Number(key)-1]?.click()
     return
   }
   if(key==='p'&&window.MotuShell&&id('mp-btn-pause')){if(!e.repeat)MotuShell.togglePause();return}
   if(window.MotuShell?.isPaused)return
   if(key==='tab'||e.target.matches?.('button:focus-visible')&&go&&key==='enter')return
   if(arrow||go)e.preventDefault()
   if(slug==='tiny-wheels'){
     if(e.repeat)return
     if(gameState==='Garage'){
       if(dx>0)nextGarageVehicle();if(dx<0)prevGarageVehicle();if(go)handleGarageAction();if(key==='g')closeGarage()
     }else if(gameState==='Playing'){if(key==='c')toggleCameraView()}
     else if(go)startPlay()
     else if(key==='g')openGarage()
     else if(/^[123]$/.test(key))selectGameMode(['SchoolBus','EndlessDash','MiniRacing'][+key-1])
     return
   }
   if(state!=='playing'){
     if(go&&!e.repeat){
       const b=['btn-start','btn-next','btn-restart'].map(id).find(el=>el?.getClientRects().length)
       if(b){e.stopImmediatePropagation();b.click();b.blur()}
     }
     return
   }
   if(go&&e.repeat)return
   k.active=true
   switch(slug){
     case 'safari-rush':if(e.repeat)e.stopImmediatePropagation();break
     case 'penalty-kings':
       k.x=260+clamp(k.x-260+dx*18,440);k.y=110+clamp(k.y-110+dy*16,210);if(go)shoot(k.x,k.y,0);break
     case 'basketball-blitz':
       if(ball.inFlight)break
       k.vx=clamp(k.vx+dx*10,920);k.vy=clamp(k.vy-dy*10,920)
       if(arrow){dragStart={x:ball.x,y:ball.y};aimVector={dx:k.vx/8.5,dy:k.vy/8.5}}
       if(go){dragStart=aimVector=null;shoot(k.vx,-k.vy)}break
     case 'fruit-merge':dropX=Math.max(JAR.left+25,Math.min(JAR.right-25,dropX+dx*15));if(go||dy>0)dropFruit();break
     case 'bubble-pop':aimAngle=Math.max(-Math.PI+.2,Math.min(-.2,aimAngle+dx*(e.shiftKey?.012:.052)));if(go||dy<0)shoot();break
     case 'arrow-escape':
       k.x=wrap(k.x+dx,gridSize);k.y=wrap(k.y+dy,gridSize)
       if(go)tryTap(offset+(k.x+.5)*cellSize,offset+(k.y+.5)*cellSize);draw();break
     case 'sort-master':
       k.i=wrap(k.i+dx+dy,tubes.length);if(go)handleClick(point((canvas.width+60)/(tubes.length+1)*(1+k.i)-30,226))
       if(key==='u')id('btn-undo').click();draw();break
     case 'traffic-tangle':{
       if(go||key==='q'||key==='e')k.i=wrap(k.i+(key==='q'?-1:1),vehicles.length)
       const v=vehicles[k.i%vehicles.length]
       if(arrow&&v){
         const x=OFFSET+(v.x+.5)*CELL,y=OFFSET+(v.y+.5)*CELL
         onPointerDown(point(x,y));onPointerMove(point(x+dx*CELL,y+dy*CELL));onPointerUp()
       }
       draw();break
     }
     case 'street-food-tycoon':
       k.i=wrap(k.i+dx+dy*2,stations.length)
       if(/^[1-6]$/.test(key))k.i=Number(key)-1
       if(go||/^[1-6]$/.test(key))handleStationTap(stations[k.i]);break
     case 'word-safari':{
       const n=dialLetterNodes.length;k.i=wrap(k.i+dx+dy,n)
       if(key==='enter'){onPointerUp();break}
       if(key==='backspace'){e.preventDefault();selectedNodes.pop()}
       if(key==='?')giveHint()
       const idx=key===' '?k.i:dialLetterNodes.findIndex((v,i)=>v.letter.toLowerCase()===key&&!selectedNodes.includes(i))
       if(idx>=0&&!selectedNodes.includes(idx)){selectedNodes.push(idx);k.i=idx}
       pointerPos=dialLetterNodes[k.i];draw();break
     }
     case 'block-mania':
       if(/^[123]$/.test(key))k.i=+key-1
       if(key==='q'||key==='e')k.i=wrap(k.i+(key==='q'?-1:1),3)
       if(!availablePieces[k.i]||availablePieces[k.i].used)k.i=availablePieces.findIndex(p=>!p.used)
       if(k.i<0)break
       draggedPiece=availablePieces[k.i]
       k.x=clamp(k.x+dx,GRID-draggedPiece.shape[0].length);k.y=clamp(k.y+dy,GRID-draggedPiece.shape.length)
       dragPos={x:OFFSET_X+40+k.x*CELL,y:OFFSET_Y+40+k.y*CELL}
       if(go)onPointerUp();draw();break
   }
 },true)
 addEventListener('blur',()=>{
   if(slug==='highway-rush')isNitro=false
   if(slug==='boda-rush')isBoosting=false
   if(slug==='monster-stunts')gasPressed=brakePressed=false
 })
 return k
})()

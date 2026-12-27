// Orthographic globe with a pin at the country's map label, never the answer.
;(async()=>{
 if(!Studio.resources)return
 const {T,model,put,ball,ring,link,glow,Reduced}=Studio.resources
 const {land,pins}=await fetch('/world/earth.json').then(r=>r.json())
 const panel=document.createElement('div');panel.style.cssText='height:clamp(62px,19vh,176px);margin:0 auto;position:relative'
 document.querySelector('#country').before(panel)
 const map=document.createElement('canvas');map.width=2048;map.height=1024
 const c=map.getContext('2d')
 c.fillStyle='#125691';c.fillRect(0,0,2048,1024)
 c.strokeStyle='#9acbef44'
 for(let i=0;i<24;i++)for(let j=0;j<12;j++)c.strokeRect(i*2048/24,j*1024/12,2048/24,1024/12)
 land.forEach((p,i)=>{
   c.fillStyle=['#3db6a3','#69c497','#6bceae','#39a994'][i%4]
   c.beginPath();p.forEach(([x,y])=>c.lineTo((x+180)*2048/360,(90-y)*1024/180));c.closePath();c.fill();c.stroke()
 })
 const material=new T.MeshPhongMaterial({map:new T.CanvasTexture(map),shininess:18})
 let yaw=.25,lat=0,last='',start=0,oldY,oldL,raf
 function render(now){
   const country=route[Math.min(index,9)][0],pin=pins[country];if(!pin)return
   if(country!==last){oldY=yaw;oldL=lat;start=now;last=country}
   const t=Reduced.matches?1:Math.min(1,(now-start)/750),k=t*t*(3-2*t)
   const lon=pin[0]*Math.PI/180,b=pin[1]*Math.PI/180
   yaw=oldY+(-Math.PI/2-lon-oldY)*k;lat=oldL+(b-oldL)*k
   const w=panel.clientWidth,h=panel.clientHeight,r=h*.445
   if(!Studio.begin(panel,w,h)){panel.remove();return}
   const globe=model('earth',g=>{
     put(g,new T.SphereGeometry(1,72,48),material,0,0,0)
   },w/2,h/2,0,r)
   globe.rotation.set(lat,yaw,0,'XYZ')
   const pos=new T.Vector3(Math.cos(lon)*Math.cos(b),Math.sin(b),-Math.sin(lon)*Math.cos(b)).applyEuler(globe.rotation)
   model('halo',g=>ring(g,glow(0x61cef5),0,0,0,1.016,.012),w/2,h/2,-r,r)
   model('pin',g=>{ball(g,glow(0xffb127),0,0,0,4);ring(g,glow(0xffffff),0,0,0,6,.18)},w/2+r*pos.x,h/2-r*pos.y,r+9)
   Studio.end()
   if(t<1)raf=requestAnimationFrame(render)
 }
 function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}
 new MutationObserver(schedule).observe(document.querySelector('#country'),{childList:true})
 new ResizeObserver(schedule).observe(panel);schedule()
})().catch(()=>{})

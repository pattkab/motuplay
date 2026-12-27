// Three.js props use Y up. Only the camera adapter translates canvas coordinates.
window.Studio=(()=>{
 if(!window.THREE)return {begin:()=>false}
 const T=THREE,pi=Math.PI,tau=pi*2,cache=new Map(),pool=new Map()
 const memo=(key,fn)=>{if(!cache.has(key))cache.set(key,fn());return cache.get(key)}
 const Reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const group=()=>new T.Group()
 const metal=0xb7d5e5,ink=0x111722,gold=0xffb12a
 const sphere=new T.SphereGeometry(1,24,16),egg=new T.SphereGeometry(1,12,9)
 const tube=new T.CylinderGeometry(1,1,1,28),brick=new T.BoxGeometry(1,1,1)
 const mat=(c,shine=28)=>typeof c==='object'?c:memo('m'+c+'/'+shine,()=>new T.MeshPhongMaterial({color:c,shininess:shine,specular:shine>50?0x777777:0x282630}))
 const glow=c=>memo('lit'+c,()=>new T.MeshBasicMaterial({color:c}))
 const clear=(c,a)=>memo('glass'+c+a,()=>new T.MeshPhongMaterial({color:c,transparent:true,opacity:a,depthWrite:false,shininess:80}))
 function put(g,geo,c,x,y,z,w=1,h=w,d=w){
   const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
 }
 const ball=(g,c,...a)=>put(g,sphere,c,...a),dot=(g,c,...a)=>put(g,egg,c,...a)
 const box=(g,c,...a)=>put(g,brick,c,...a)
 const cyl=(g,c,x,y,z,r,h)=>put(g,tube,c,x,y,z,r,h,r)
 function ring(g,c,x,y,z,r,t=.05){
   return put(g,memo('tor'+t,()=>new T.TorusGeometry(1,t,8,36)),c,x,y,z,r)
 }
 function link(g,c,a,b,r){
   const v=new T.Vector3(...a),u=new T.Vector3(...b),mid=v.clone().lerp(u,.5)
   const m=cyl(g,c,...mid.toArray(),r,v.distanceTo(u))
   m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());return m
 }
 function relief(points,depth,bevel=.04){
   return memo('shape'+points.join('/')+':'+depth+':'+bevel,()=>{
    const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
    return new T.ExtrudeGeometry(shape,{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:3,steps:1}).translate(0,0,-depth/2)
   })
 }
 const cushion=memo('pad',()=>{const s=new T.Shape();s.moveTo(-.35,-.44)
   s.lineTo(.35,-.44);s.quadraticCurveTo(.44,-.44,.44,-.35);s.lineTo(.44,.35);s.quadraticCurveTo(.44,.44,.35,.44)
   s.lineTo(-.35,.44);s.quadraticCurveTo(-.44,.44,-.44,.35);s.lineTo(-.44,-.35);s.quadraticCurveTo(-.44,-.44,-.35,-.44)
   return new T.ExtrudeGeometry(s,{depth:.14,bevelThickness:.04,bevelSize:.04,bevelSegments:3}).translate(0,0,-.07)
 })
 function label(g,str,color,size,z){
   const m=memo('text'+str+color,()=>{
     const cv=document.createElement('canvas');cv.width=cv.height=128
     const ctx=cv.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle'
     ctx.fillStyle=color;ctx.font='900 100px system-ui';ctx.fillText(str,64,59,122)
     return new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false})
   })
   return put(g,memo('flat',()=>new T.PlaneGeometry(1,1)),m,0,0,z,size)
 }
 function lighting(scene){
   scene.add(new T.HemisphereLight(0xfffaf0,0x94a1c5,.81))
   const key=new T.DirectionalLight(0xffefdb,.79);key.position.set(-4,7,5);scene.add(key)
   const rim=new T.DirectionalLight(0x91dfff,.62);rim.position.set(4,2,-3);scene.add(rim)
 }
 let gl,scene,cam,host,disabled=false,width,height,committed=false
 function begin(el,w=el.width,h=el.height){
   if(disabled)return false
   if(!gl){
     try{gl=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})}catch{disabled=true;return false}
     host=el;scene=new T.Scene();lighting(scene)
     cam=new T.OrthographicCamera(0,w,0,-h,.1,4000);cam.position.z=2000
     const layer=gl.domElement;layer.dataset.stage='3d';layer.setAttribute('aria-hidden','true')
     layer.style.cssText='pointer-events:none!important;position:absolute;max-height:none;max-width:none;background:transparent!important;box-shadow:none!important;aspect-ratio:auto;touch-action:none;'
     if(el.tagName==='CANVAS')el.after(layer)
     else{el.style.position='relative';el.append(layer)}
     function align(){
       const onCanvas=el.tagName==='CANVAS'
       const W=el.clientWidth,H=el.clientHeight
       layer.style.left=(onCanvas?el.offsetLeft:0)+'px';layer.style.top=(onCanvas?el.offsetTop:0)+'px'
       layer.style.width=W+'px';layer.style.height=H+'px';layer.style.borderRadius=getComputedStyle(el).borderRadius
       const d=Math.min(2,devicePixelRatio,Math.sqrt(1550000/Math.max(1,W*H)))
       gl.setSize(Math.max(1,W*d|0),Math.max(1,H*d|0),false)
       if(committed)gl.render(scene,cam)
     }
     new ResizeObserver(align).observe(el);addEventListener('resize',align);align()
     layer.addEventListener('webglcontextlost',e=>{e.preventDefault();disabled=true;layer.hidden=true;if(typeof draw==='function')draw()})
     layer.addEventListener('webglcontextrestored',()=>{disabled=false;layer.hidden=false;if(typeof draw==='function')draw()})
   }
   if(w!==width||h!==height){width=w;height=h;cam.right=w;cam.bottom=-h;cam.updateProjectionMatrix()}
   for(const batch of pool.values())batch.n=0
   return true
 }
 function model(key,build,x,y,z=0,scale=1){
   if(!pool.has(key))pool.set(key,{list:[],n:0})
   const b=pool.get(key);let g=b.list[b.n++]
   if(!g){g=group();build(g);scene.add(g);b.list.push(g)}
   g.visible=true;g.position.set(x,-y,z);g.scale.setScalar(scale);g.rotation.set(0,0,0);return g
 }
 function end(){
   for(const {list,n} of pool.values())for(let i=n;i<list.length;i++)list[i].visible=false
   gl.render(scene,cam);committed=true
 }
 function shadow(x,y,r,b,z=-130){
   const s=model('shade',g=>dot(g,clear(0x120a20,.42),0,0,0,1,1,.02),x,y,z)
   s.scale.set(r,b,1)
 }
 function marbles(x,y,r,c){
   model('bubble'+c,g=>{
     ball(g,mat(c,90),0,0,0,1)
     dot(g,glow(0xfffefe),-.34,.49,.81,.19,.105,.07).rotation.z=.45
     dot(g,glow(0xcceaff),-.58,.26,.78,.069)
     ring(g,clear(0xe0fcff,.44),0,0,.18,.96,.024)
   },x,y,0,r-1)
 }
 function block(x,y,size,c){
   const g=model('tile'+c,g=>{put(g,cushion,mat(c,65),0,0,0);put(g,cushion,c,0,0,.096,.79,.79,.32)},x+size*.5,y+size*.5,0,size*.95)
   g.rotation.x=.29;g.rotation.y=-.115
 }
 function arrows3(a,x,y,size,focused){
   const g=model('arrow'+focused,g=>{
     put(g,cushion,focused?gold:0x138d91,0,0,0)
     put(g,relief([[0,.33],[-.29,.035],[-.104,.035],[-.104,-.29],[.104,-.29],[.104,.035],[.29,.035]],.054,.012),0xfffaf0,0,0,.15)
   },x,y,0,size*.85)
   g.rotation.set(.24,-.08,-a.dir*pi/2)
 }
 function token(x,y,r,str,active,focused){
   const g=model('key'+str+active+focused,g=>{
     cyl(g,active?0xffb626:0xffebbd,0,0,0,1,.43).rotation.x=pi/2
     ring(g,focused?glow(0xbaff40):0xad651e,0,0,.22,.91,focused?.098:.049)
     label(g,str,'#331c12',1.45,.24)
   },x,y,active?8:0,r)
   g.rotation.x=active?.06:.19
 }
 function vial(x,y,colors,active){
   const g=model('tube'+active,g=>{
     cyl(g,clear(0xcaf4ff,.16),0,-92,0,28,184)
     ball(g,clear(0xa5e6ff,.24),0,-183,0,28,17,28)
     ring(g,active?gold:metal,0,0,0,29,.078).rotation.x=pi/2
     link(g,clear(0xffffff,.65),[-22,-5,18],[-22,-177,18],1.7)
   },x,y)
   g.rotation.x=.21
   colors.forEach((c,j)=>{
     const m=model('liquid'+c,g=>{
       cyl(g,mat(c,65),0,0,0,25,42)
       ring(g,clear(0xffffff,.44),0,21,0,24,.036).rotation.x=pi/2
     },x,y+(166-j*43)*.978,-(166-j*43)*.209)
     m.rotation.x=.21
   })
 }
 function fruit(t,x,y,r,c){
   const g=model('fruit'+t,g=>{
     ball(g,mat(c,42),0,0,0,.99,.97,.99)
     if(t===7)for(let i=0;i<9;i++){
       const a=i*tau/9
       dot(g,0x12582f,.961*Math.sin(a),0,.961*Math.cos(a),.11,.74,.11)
     }
     if(t===6||t===1||t===3)for(let i=0;i<38;i++){
       const b=Math.acos(1-2*(i+.5)/38),a=2.4*i
       dot(g,t===6?0xb75915:0xffdf84,.98*Math.cos(a)*Math.sin(b),.97*Math.cos(b),.98*Math.sin(a)*Math.sin(b),t===3?.018:.049)
     }
     if(t===2)for(let i=0;i<7;i++)ball(g,i%2?0x762ad9:0xa04ade,.58*Math.cos(i),.58*Math.sin(i),.48,.36)
     if(t!==7){
       link(g,0x573018,[0,.8,.07],[.13,1.11,.12],.048)
       for(let s of [-1,1])dot(g,s>0?0x67bb37:0x248745,s*.27,.91,.17,.31,.12,.15).rotation.z=s*.41
     }
   },x,y,0,r)
   g.rotation.set(.19,Math.sin(x*.022)*.55,-x*.006)
 }
 function basket(hoop,points){
   const net=model('rim',g=>{
     ring(g,0xff5514,0,0,0,38,.079).rotation.x=pi/2
     for(let j=0;j<12;j++){
       const a=tau*j/12
       for(let s of [-1,1])link(g,0xf8f9ed,[38*Math.cos(a),0,38*Math.sin(a)],[21*Math.cos(a+s),-46,21*Math.sin(a+s)],.82)
     }
     ring(g,0xfffbef,0,-46,0,21,.04).rotation.x=pi/2
   },hoop.x,hoop.y,0)
   net.rotation.set(.22,0,(points[2].x-points[2].ox)*.012)
   net.scale.y=Math.max(.76,Math.min(1.45,points[5].y/48))
 }
 function goal(goal,ripple){
   const g=model('frame',g=>{
     const w=goal.w/2,h=goal.h
     for(let s of [-1,1]){
       link(g,0xe6f0ff,[s*w,0,0],[s*w,-h,0],5)
       link(g,0xb6c6dc,[s*w,0,0],[s*(w-22),-19,-58],3)
       link(g,metal,[s*w,-h,0],[s*(w-22),-h+11,-58],3)
       link(g,0xb6c6dc,[s*(w-22),-19,-58],[s*(w-22),-h+11,-58],2)
     }
     link(g,0xf9ffff,[-w,0,0],[w,0,0],5)
     link(g,metal,[-w+22,-19,-58],[w-22,-19,-58],2)
   },goal.x+goal.w/2,goal.y,-44)
   g.rotation.y=ripple*.025
 }

 function sports(b,soccer){
   const r=b.r*(soccer?b.scale:1)
   shadow(b.x,soccer?Math.max(b.y+r,330):470,r*1.12,r*.22)
   const g=model('ball',g=>{
     ball(g,soccer?0xf9faf3:0xe76920,0,0,0,1)
     if(soccer){
       const phi=(1+Math.sqrt(5))/2
       for(const a of [-1,1])for(const b of [-phi,phi])for(const v of [[0,a,b],[a,b,0],[b,0,a]]){
         const n=new T.Vector3(...v).normalize()
         const patch=put(g,memo('pent',()=>new T.CircleGeometry(.344,5)),ink,...n.clone().multiplyScalar(1.005).toArray())
         patch.lookAt(n.clone().multiplyScalar(2))
         for(let i=0;i<5;i++){
           const angle=i*tau/5
           const pt=new T.Vector3(Math.cos(angle),Math.sin(angle),0).applyQuaternion(patch.quaternion)
           const p=n.clone().multiplyScalar(.94).addScaledVector(pt,.32)
           link(g,ink,p.toArray(),p.clone().addScaledVector(pt,.22).addScaledVector(n,-.083).toArray(),.014)
         }
       }
     }else{
       for(let a of [0,pi/2])ring(g,ink,0,0,0,1,.032).rotation.y=a
       for(let a of [-.53,.53])ring(g,ink,0,a,0,.848,.034).rotation.x=pi/2
     }
   },b.x,b.y,70,r)
   const spin=soccer?b.rotation:b.rot;g.rotation.set(.32+spin*.44,spin*.8,spin)
 }


 // Longitudinal sections describe the bodywork from tail to nose, +Z forward.
 function hull(sections){
   return memo('loft'+JSON.stringify(sections),()=>{
     const pos=[],idx=[]
     for(const [z,w,b,h] of sections){
       const j=pos.length/3
       for(const [x,y] of [[-w*.86,b],[-w,b+.09],[-w,h-.09],[-w*.79,h],[w*.79,h],[w,h-.09],[w,b+.09],[w*.86,b]])pos.push(x,y,z)
       if(j)for(let i=0;i<8;i++){const a=j+i,b=j+(i+1)%8;idx.push(a-8,b,b-8,a-8,a,b)}
     }
     const n=pos.length/3-8
     for(let i=1;i<7;i++)idx.push(0,i,i+1,n,n+i+1,n+i)
     const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return geo
   })
 }
 function tire(g,x,y,z,r,w){
   const pivot=group();g.add(pivot);pivot.position.set(x,y,z);pivot.name='tire'
   cyl(pivot,0x131520,0,0,0,r,w).rotation.z=pi/2
   cyl(pivot,metal,0,0,0,r*.64,w+.018).rotation.z=pi/2
   cyl(pivot,ink,0,0,0,r*.49,w+.024).rotation.z=pi/2
   for(let i=0;i<3;i++)box(pivot,metal,0,0,0,w+.032,r*1.16,.047).rotation.x=i*pi/3
   return pivot
 }
 function vehicle(g,kind,paint){
   const bus=kind==='taxi', SUV=kind==='jeep', tall=bus||SUV
   const color=paint||({red:0xdf2025,taxi:0xf4f2e3,jeep:0x21a695,violet:0x763afa})[kind]
   const glass=mat(0x193349,68)
   if(kind==='moto'){
     for(const z of [-.69,.72])tire(g,0,.365,z,.365,.24)
     for(const s of [-1,1]){
       link(g,metal,[s*.16,.36,.72],[s*.16,1.16,.38],.045)
       link(g,ink,[s*.15,.37,-.69],[s*.15,.72,.12],.06)
       link(g,metal,[s*.2,.89,.25],[s*.46,1.13,.4],.045)
       dot(g,metal,s*.48,1.24,.4,.096,.055,.045)
       link(g,0x1e273e,[s*.16,.91,-.32],[s*.28,.7,.18],.129)
       link(g,0x1e273e,[s*.28,.7,.18],[s*.3,.32,-.07],.1)
       dot(g,ink,s*.31,.28,-.02,.12,.095,.2)
       link(g,0xe95114,[s*.22,1.39,-.18],[s*.35,1.08,.04],.1)
       link(g,ink,[s*.35,1.08,.04],[s*.41,1.14,.38],.078)
     }
     ball(g,0xc81d26,0,.77,0,.25,.22,.56);box(g,ink,0,.8,-.43,.44,.15,.7)
     ball(g,0xff6614,0,1.2,-.25,.32,.47,.23).rotation.x=.28
     box(g,ink,0,1.21,-.45,.47,.48,.16)
     box(g,gold,0,1.2,-.545,.42,.11,.03)
     ball(g,mat(0xffac18,69),0,1.76,-.13,.258,.267,.27)
     ring(g,ink,0,1.73,-.12,.26,.14).rotation.x=pi/2
     box(g,glow(0xff3831),0,.79,-.79,.31,.1,.04)
     box(g,0xf4d279,0,.636,-.8,.32,.13,.035);return
   }
   const top=bus?2.06:SUV?1.74:1.34
   put(g,hull([[-2,.87,.27,.89],[-1.65,.965,.22,1.04],[.45,.94,.24,.96],[1.7,.955,.23,.85],[2,.84,.31,.69]]),mat(color,60),0,0,0)
   put(g,hull([[tall?-1.94:-1.53,.86,.77,1.08],[tall?-1.79:-.79,.79,.78,top],[bus?1.33:.38,.77,.76,top],[bus?1.78:1.19,.85,.72,.94]]),glass,0,0,0)
   const roofY=top+.015
   box(g,color,0,roofY,bus?-.22:SUV?-.7:-.19,1.4,.082,bus?3.11:SUV?2.16:1.23)
   for(const s of [-1,1]){
     for(const z of [-1.32,1.28])tire(g,s*.85,.36,z,.362,.31)
     box(g,color,s*.8,(top+.94)/2,-.16,.078,top-.89,.115)
     dot(g,ink,s*1.01,1.01,.72,.156,.064,.086)
     box(g,glow(0xcc0e24),s*.615,.773,-2.017,.45,.139,.024)
     box(g,glow(0xfffbd8),s*.6,.587,2.01,.388,.115,.042)
     cyl(g,metal,s*.68,.335,-2,.084,.2).rotation.x=pi/2
     if(bus)box(g,0x186ede,s*.967,.64,0,.016,.095,3.4)
   }
   box(g,ink,0,.398,-2,1.67,.128,.049)
   box(g,0xffca45,0,.601,-2.04,.49,.148,.022)
   for(let side of [-1,1]){
     box(g,0x211d2c,side*.61,.77,-2.014,.54,.185,.035)
     for(let i=0;i<3;i++)box(g,glow(0xff453e),side*(.46+.15*i),.78,-2.055,.095,.108,.022)
     link(g,color,[side*.735,1.01,tall?-1.94:-1.53],[side*.671,top,tall?-1.79:-.79],.056)
     box(g,ink,side*.97,.31,0,.031,.098,1.79)
     cyl(g,ink,side*.68,.335,-2.011,.062,.2).rotation.x=pi/2
   }
   box(g,0x181a27,0,.918,-1.977,1.62,.05,.05)
   box(g,metal,0,.764,-2.04,.15,.064,.02)
   if(!tall){
     for(const s of [-1,1])box(g,ink,s*.59,1.026,-1.84,.058,.19,.14)
     box(g,ink,0,1.14,-1.84,1.92,.057,.232)
   }
 }
 function lot(v,x,y,w,h,focus){
   const paint=v.isHero?0xf73730:[0x4abcea,0xfbaa23,0x637cff,0xd2ebfa,0x23c997,0xdf85ff][v.id%6]
   const g=model('auto'+paint+v.len,g=>vehicle(g,v.len===3?'taxi':'red',paint),x+w/2,y+h/2)
   const scale=Math.min(w,h)/2.25
   g.scale.set(scale,scale,Math.max(w,h)/4.2)
   g.rotation.set(1.35,0,v.dir==='h'?pi/2:pi,'ZXY')
   shadow(x+w/2+3,y+h/2+5,w*.56,h*.56)
   if(focus)model('select',g=>ring(g,glow(0xdeff55),0,0,0,17,.14),x+w/2,y+h/2,100)
 }
 function runner(g){
   // Anatomical proportions in local units with the hip as origin.
   const skin=0x743920,cloth=0x11385b,vest=0xff6021
   ball(g,vest,2,14,0,8,16,10).rotation.z=-.18
   dot(g,cloth,0,0,0,8,7,9)
   link(g,skin,[4,24,0],[6,32,0],4)
   ball(g,skin,7,35,0,6.7,8,6.3)
   dot(g,skin,10,32,0,4.7,5,5.35)
   dot(g,skin,13,34,0,1.5,1.45,2.6)
   dot(g,0x1c1219,5.9,39,0,7.4,5.5,6.8)
   for(const s of [-1,1]){
     dot(g,ink,12,36,s*3.8,.74)
     dot(g,skin,6,34,s*6,1.52,1.69,1)
     const leg=group(),calf=group(),arm=group(),fore=group()
     g.add(leg,arm);leg.position.set(0,0,s*4.4);leg.add(calf);calf.position.y=-21
     arm.position.set(4,23,s*8.1);arm.add(fore);fore.position.y=-15
     dot(leg,skin,0,-13,0,4.52,11.6,4)
     dot(leg,cloth,0,-6,0,5.7,10,5.15)
     cyl(leg,0xffbc21,0,-12,0,5,1.25)
     link(calf,skin,[0,0,0],[0,-19,0],2.54)
     dot(calf,skin,-.8,-7,0,3.43,8,3)
     dot(calf,0xf7f5e2,2,-20,0,6.9,3,3.3)
     dot(calf,0xd7440e,2,-22,0,7,1.48,3.39)
     dot(arm,skin,0,-6.4,0,3.64,10.51,3.56)
     dot(arm,vest,0,-1,0,4.19,5,4.23)
     dot(fore,skin,0,-7,0,2.74,9,2.65)
     dot(fore,skin,0,-15,0,3,3.94,2.6)
     g.userData[s]={leg,calf,arm,fore}
   }
 }
 function safari(dist,p,floor,obs,items){
   const phase=dist*.052,flying=p.jumpCount>0,slide=p.isSliding
   {
     for(let i=0;i<6;i++)model('grass',g=>{
       for(let j=-2;j<=2;j++)dot(g,j%2?0x96a646:0xb88a3e,j*6,0,0,3,12+Math.abs(j)*3,2).rotation.z=-j*.25
     },((i*211+Math.sin(i*17)*35-dist*1.4)%1200+1200)%1200-70,512+17*Math.sin(i*12.7),95,1.2+.61*Math.cos(i*4))
   }
   for(let i=0;i<13;i++){
     const x=((i*127-dist*.62)%1651+1651)%1651-130
     const stone=model('pebble'+i%3,g=>put(g,new T.DodecahedronGeometry(1),[0x956037,0xba9051,0x875d39][i%3],0,0,0),x,410+Math.sin(i)*6,-77)
     stone.scale.set(6+3*Math.sin(i*37),3,4);stone.rotation.z=i
   }
   const g=model('sprinter',runner,p.x,p.y-(slide?13:flying?41:49+3*Math.abs(Math.sin(phase))),18,slide?1.02:1.17)
   g.rotation.set(0,-.22,slide?1.11:-.115)
   for(const s of [-1,1]){
     const {leg,calf,arm,fore}=g.userData[s],swing=s*Math.sin(phase)
     leg.rotation.z=slide?.39:flying?.49+s*.84:.21+.97*swing
     calf.rotation.z=slide?-.14:flying?-.9:-.21-1.39*Math.max(0,s*Math.cos(phase))
     arm.rotation.z=slide?-.88:flying?-.33-s*.96:-.29-.94*swing
     fore.rotation.z=slide?.26:1.51+.24*swing
   }
   shadow(p.x,floor,31,6)
   for(const it of items){
     const c=model('token',g=>{
       cyl(g,0xffab10,0,0,0,14,4).rotation.x=pi/2
       ring(g,0xffec70,0,0,2,12,.1);label(g,'★','#fffadb',17,2.1)
     },it.x,it.y,0)
     c.rotation.y=Math.sin(dist*.021+it.y)*1.23
   }
   for(const o of obs){
     if(o.type==='branch'){
       const log=model('branch',g=>{
         link(g,0x613018,[-56,1,0],[52,0,0],12)
         for(let i=-2;i<=2;i++)link(g,0x77371d,[i*19,2,0],[i*19-9,21,0],4)
         for(let i=-3;i<=3;i++)dot(g,i%2?0x749c25:0x427518,15*i,17,0,18,8,11)
       },o.x,o.y-13)
       log.rotation.y=.33;continue
     }
     shadow(o.x,floor,o.width*.64,6)
     if(o.type!=='rhino'){
       model('stone',g=>put(g,new T.DodecahedronGeometry(1),0x95664b,0,0,0),o.x,floor-21,0,27).rotation.z=o.x*.004;continue
     }
     const rh=model('rhino',g=>{
       const skin=0x766860
       ball(g,skin,7,32,0,34,22,17);ball(g,skin,-9,34,0,19,24,16)
       ball(g,0x726560,-26,29,0,20,14,12).rotation.z=.53
       dot(g,skin,-41,19,0,10,8,10)
       put(g,new T.ConeGeometry(4,20,14),0xe9dabe,-45,34,0).rotation.z=.42
       for(const s of [-1,1]){
         dot(g,ink,-32,32,s*10,1.8);dot(g,skin,-20,46,s*7,4,7,3)
         for(const i of [-1,1])dot(g,skin,8+i*19,14,s*9,6,16,6).name='foot'+s*i
       }
     },o.x,floor)
     for(const m of rh.children)if(m.name)m.rotation.z=(m.name==='foot1'?1:-1)*.43*Math.sin(dist*.05)
   }
   if(!Reduced.matches&&!flying)for(let i=0;i<8;i++){
     const t=(dist/88+i*.125)%1
     model('dust',g=>dot(g,clear(0xffcf87,.35),0,0,0,1),p.x-15-t*77,floor-4-t*(i%3+1)*8,3,1+4*t)
   }
 }


 function stunts(truck,spin,offset,obs){
   for(const a of obs){
     const x=a.x-offset
     if(x>1120||x< -450)continue
     if(a.type==='ramp'){
       const ramp=model('incline',g=>{
         put(g,relief([[0,0],[1,1],[1,0]],1,.002),0xb15d29,0,0,0)
         for(let j=0;j<7;j++)box(g,j%2?gold:ink,(j+.5)/7,(j+.5)/7,.51,.143,.05,.03).rotation.z=.783
       },x,460,-68)
       ramp.scale.set(a.width,a.height,94);ramp.rotation.x=.21
     }else{
       const wreck=model('wreck',g=>vehicle(g,'jeep',0xa34125),x,461,-55)
       wreck.rotation.set(.13,pi/2,0);wreck.scale.set(25,a.crushed?6:24,a.width/4)
     }
   }
   shadow(truck.x,460,74,11)
   const car=model('truck',g=>{
     const body=group();g.add(body);body.name='frame'
     put(body,hull([[-2,.92,.74,1.4],[-1,.94,.72,1.5],[1,.94,.71,1.5],[2,.87,.79,1.31]]),mat(0x95d52c,60),0,0,0)
     put(body,hull([[-1.1,.8,1.33,1.59],[-.85,.79,1.29,2.19],[.29,.79,1.31,2.2],[.91,.85,1.28,1.53]]),0x1b3141,0,0,0)
     box(body,0x95d52c,0,2.21,-.27,1.55,.1,1.25)
     for(let s of [-1,1]){
       box(body,ink,s*.95,1.19,0,.06,.24,3.78).rotation.x=.087
       box(body,0xffef53,s*.99,1.24,0,.04,.13,1.69).rotation.x=-.42
       for(let z of [-1.28,1.28]){
         link(body,metal,[s*.71,.98,z*.5],[s*1.1,.01,z],.085)
         const tireMesh=tire(g,s*1.06,0,z,.93,.69)
         for(let j=0;j<14;j++)box(tireMesh,0x252831,0,.923*Math.cos(j*tau/14),.923*Math.sin(j*tau/14),.72,.083,.205).rotation.x=j*tau/14
       }
     }
     for(let i=-2;i<=2;i++)dot(body,glow(0xfff1bd),i*.293,2.34,.24,.114)
   },truck.x,truck.y,30,26)
   car.rotation.set(.11,1.27,-truck.angle,'ZXY')
   for(const m of car.children)if(m.name==='tire')m.rotation.x=spin;else m.position.y= -truck.suspensionCompression/26
 }
 function orbit(x,y,target,age,rocks,immune){
   for(const a of rocks){
     const m=model('meteor',g=>{
       put(g,new T.DodecahedronGeometry(1),0x94708a,0,0,0)
       for(let i=0;i<6;i++)dot(g,i%2?0x593e59:0x664853,Math.cos(i)*.58,.6*Math.sin(i),.61,.19,.21,.13)
     },a.x,a.y,0,a.r)
     m.rotation.set(age+a.x,age*1.7+a.y,age)
   }
   const jet=model('jet',g=>{
     put(g,relief([[0,32],[-8,4],[-25,-17],[-9,-14],[0,-20],[9,-14],[25,-17],[8,4]],4,1),metal,0,0,0)
     ball(g,0x2d58aa,0,3,3,7,24,5);ball(g,mat(0x76faff,89),0,6,6,4,10,4)
     for(let s of [-1,1]){
       cyl(g,0x3a364d,s*10,-11,1,3.42,19)
       dot(g,glow(0x65f6ff),s*10,-22,1,2.65,6,2.65)
       box(g,0xed4314,s*18,-8,3,4,12,2).rotation.z=-s*.71
     }
   },x,y,5)
   jet.rotation.set(.24,Math.max(-.65,Math.min(.65,(x-target)*.012)),.04*Math.sin(age*6))
   if(immune>0)model('shield',g=>ball(g,clear(0x37deff,.23),0,0,0,38),x,y)
 }
 function kitchen(stations,t){
   for(const s of stations.slice(0,4)){
     const x=s.x+s.w/2,grill=s.type==='skewer',ready=s.state!=='empty'
     shadow(x,457,45,15)
     const pan=model(s.type,g=>{
       if(grill){
         box(g,ink,0,0,0,86,19,67)
         box(g,glow(0xff5c13),0,10,0,75,1,54)
         for(let i=-5;i<=5;i++)box(g,metal,i*7,12,0,3,2,62)
       }else{
         cyl(g,0x293245,0,0,0,40,16);cyl(g,ink,0,8,0,37,2)
         ring(g,metal,0,8,0,39).rotation.x=pi/2
         box(g,ink,0,-1,56,12,9,49)
       }
     },x,437)
     pan.rotation.x=.82
     if(ready){
       const food=model('meal'+grill+(s.state==='burnt'),g=>{
         const burnt=s.state==='burnt'
         if(grill)for(const i of [-1,1]){
           cyl(g,0xffd987,i*14,0,0,1.6,82).rotation.x=pi/2
           for(let j=-2;j<=2;j++)box(g,burnt?ink:[0xc55227,0x86a834,0xeb5125][(j+3)%3],i*14,0,j*11,17,14,10).rotation.y=.25*j
         }else{
           cyl(g,burnt?ink:0xffcb70,0,0,0,33,6)
           for(let j=0;j<14;j++)dot(g,j%2?0xad5623:0x5b9120,Math.sin(j)*j*2,3,Math.cos(j)*j*2,3,1,3)
         }
       },x,423,16)
       food.rotation.x=.82
       if(!Reduced.matches&&s.state==='cooking')for(let i=0;i<3;i++){
         const k=(t*.00085+i/3)%1
         model('steam',g=>dot(g,clear(0xffffff,.29),0,0,0,4,9,5),x+i*14-14+Math.sin(k*8)*4,407-51*k,10,1-k)
       }
     }
   }
   for(const s of [-1,1]){
     const drink=model('glass',g=>{
       cyl(g,0xff8815,0,0,0,17,37);cyl(g,clear(0xb6edff,.35),0,3,0,19,48)
       ring(g,metal,0,27,0,19).rotation.x=pi/2
       link(g,0xe81a39,[5,2,0],[13,45,0],2)
       dot(g,0x43ab34,-11,24,0,10,5,5)
     },240+s*141,650)
     drink.rotation.x=.33
   }
 }
 function board(host,honey){
   function redraw(){
     if(!begin(host,host.clientWidth,host.clientHeight))return
     const bounds=host.getBoundingClientRect()
     for(const b of host.querySelectorAll('button')){
       const r=b.getBoundingClientRect(),x=r.x-bounds.x+r.width/2-host.clientLeft,y=r.y-bounds.y+r.height/2-host.clientTop
       const focus=b.matches(':focus-visible,:hover'),on=b.getAttribute('aria-pressed')==='true'
       if(honey){
         const m=model('wax'+on+focus,g=>{
           cyl(g,focus?0x54ffff:on?0xffa300:0x34335a,0,0,0,1,.35).geometry=memo('hex',()=>new T.CylinderGeometry(1,1,1,6))
           put(g,cache.get('hex'),on?0xffda46:0x23203e,0,.2,0,.84,.08,.84)
           label(g,on?'✦':'·',on?'#8b3d03':'#dbb7ff',1.18,.252).rotation.x=-pi/2
           g.children[2].position.set(0,.25,0)
         },x,y,0,r.height*.485)
         m.rotation.x=1.36
       }else{
         const count=+b.textContent,n=Math.min(count,12),radius=r.width*.47
         const m=model('pit'+focus+b.disabled,g=>{
           ring(g,focus?glow(0xd9ff71):b.disabled?0xb37236:0x7cead8,0,0,0,.986,.06)
           ring(g,0x804125,0,0,-.07,.86,.102)
         },x,y,0,radius)
         m.rotation.x=.12
         for(let j=0;j<n;j++){
           const a=tau*j/n
           model('bean'+(j%2),g=>ball(g,mat(j%2?0xffad12:0x17d9d8,78),0,0,0,1,.71,.82),x+radius*.714*Math.cos(a),y+radius*.714*Math.sin(a),6,radius*.163).rotation.z=-a+.6
         }
       }
     }
     end()
   }
   if(!begin(host,host.clientWidth,host.clientHeight))return
   const css=document.createElement('style')
   css.textContent=honey?'#board button{color:transparent!important;background:none!important;border:none}':'#pits i{visibility:hidden}'
   document.head.append(css)
   const schedule=()=>requestAnimationFrame(redraw)
   for(const event of ['pointerover','pointerout','focusin','focusout'])host.addEventListener(event,schedule)
   new ResizeObserver(schedule).observe(host)
   new MutationObserver(schedule).observe(host,{childList:true,attributes:true,attributeFilter:['aria-pressed'],subtree:true})
   redraw()
 }
 return {begin,end,vehicle,lighting,marbles,block,arrows3,token,vial,fruit,basket,goal,sports,lot,safari,stunts,orbit,kitchen,board,
   resources:{T,model,put,ball,ring,link,glow,memo,Reduced}}
})()

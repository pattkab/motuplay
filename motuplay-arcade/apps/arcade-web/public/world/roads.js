// Shared road geometry. In Three.js the camera looks along +Z, with +X on the left.
window.RoadWorld=(()=>{
 const T=THREE,cache=new Map(),loader=new T.TextureLoader()
 function material(id,u=1,v=1,alpha=false){
   const key=id+'-'+u+'-'+v+'-'+alpha
   if(!cache.has(key)){
     const map=loader.load('/world/'+id+'.webp')
     map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(u,v);map.anisotropy=4
     cache.set(key,new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:alpha ? .82 : 0}))
   }
   return cache.get(key)
 }
 const solids=new Map()
 function mesh(g,shape,m,x,y,z){
   if(typeof m==='number'){
     if(!solids.has(m))solids.set(m,new T.MeshBasicMaterial({color:m}))
     m=solids.get(m)
   }
   const obj=new T.Mesh(shape,m);obj.position.set(x,y,z);g.add(obj);return obj
 }
 const plane=new T.PlaneGeometry(1,1),cube=new T.BoxGeometry(1,1,1)
 function slab(g,w,h,d,m,x,y,z){const a=mesh(g,cube,m,x,y,z);a.scale.set(w,h,d);return a}
 function card(g,name,x,z,w,h,y=0){
   const a=mesh(g,plane,material(name,1,1,true),x,y+h/2,z);a.scale.set(w,h,1);a.rotation.y=Math.PI;return a
 }
 function panorama(scene,city){
   scene.background=loader.load('/world/'+(city?'city':'desert')+'.webp')
   scene.fog=new T.Fog(city?0xffdfbf:0xfddbb9,35,123)
 }
 const rockShape=new T.DodecahedronGeometry(1)
 const stonePaint=new T.MeshLambertMaterial({color:0x9c5b3b,flatShading:true})
 function street(g,half,city,seed){seed=Math.abs(seed)
   for(const side of [-1,1]){
     const x=side*(half+1.65)
     slab(g,.14,.018,30,0xffdc8d,side*(half-.2),.015,15)
     if(city){
       slab(g,3.6,.22,30,material('paving',1,8),x,.01,15)
       for(let j=0;j<3;j++){
         const z=j*10+5,kind=(seed+j+(side===1?1:0))%3,h=5+kind*4+((seed+j)%3)*2
         const pos=side*(half+7.35+(j===2?.55:0))
         slab(g,7.6,3.2,9.94,material('store'),pos,1.61,z)
         slab(g,8,.2,10,0xdbc4ad,pos,3.28,z)
         slab(g,7.65,h,9.85,material(['flat','glass','brick'][kind],1,Math.ceil(h/8)),pos,3.38+h/2,z)
         slab(g,8,.32,10,0xffe5c7,pos,3.5+h,z)
         if(j===0||j===2){
           const species=['purple','palm','tree'][(seed+j)%3]
           card(g,species,x,z,species==='palm'?4.7:6.6,7,.1)
         }else if(side>0)card(g,'shop',x,z,3.9,3,.1)
         else{
           slab(g,.11,5,.11,0x344050,x,2.5,z)
           slab(g,1.65,.1,.18,0x344050,x+.75,5,z)
           slab(g,.74,.1,.27,0xffeeaf,x+1.3,4.89,z)
         }
       }
     }else{
       slab(g,60,.08,30,material('sand',5,3),side*(half+30),-.08,15)
       for(let i=0;i<3;i++)card(g,i===1?'grass':'cactus',side*(half+1.7+(i+seed)%4),4+i*10,i===1?2:2.4,i===1?1:3.5)
       const band=(seed+(side<0?3:0))%5
       if(band!==1){
         const cliff=card(g,'mesa',side*(half+18+band*5),6+band*4,19+band*4,9+(band*7)%11,-.48)
         if(side<0)cliff.scale.x*=-1
       }
       for(let i=0;i<4;i++){
         const stone=mesh(g,rockShape,stonePaint,side*(half+3+(band*5+i*7)%16),.13,(i*7+band*4)%30)
         stone.rotation.set(.1*i,i+band,.23*band)
         stone.scale.set(1.2+i*.33,.44+i*.22,1.2+.41*(band%3))
       }
       slab(g,.18,.24,30,0xb4aaa1,side*(half+.4),.65,15)
       for(let z=1;z<30;z+=6)slab(g,.15,.69,.16,0x544b42,side*(half+.4),.33,z)
     }
   }
 }
 function racer(canvas,city){
   let renderer
   try{renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'})}catch{return null}
   const el=renderer.domElement
   el.style.cssText='position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;border-radius:0;pointer-events:none'
   canvas.after(el);canvas.style.display='none'
   const scene=new T.Scene(),camera=new T.PerspectiveCamera(56,1,.15,145)
   panorama(scene,city);Studio.lighting(scene)
   const lanes=city?3:4,half=lanes*1.6
   const pieces=Array.from({length:5},(_,i)=>{
     const seg=new T.Group();scene.add(seg)
     slab(seg,half*2,.1,30,material('asphalt',2,5),0,-.05,15)
     for(let l=1;l<lanes;l++)for(let z=1;z<30;z+=6)slab(seg,.10,.015,3,0xfff8ec,l*3.2-half,.01,z)
     street(seg,half,city,i);return seg
   })
   const shade=new T.MeshBasicMaterial({color:0x0c0c18,transparent:true,opacity:.55,depthWrite:false})
   const circle=new T.CircleGeometry(1,24),pool=[]
   let used=0,travel=0,active=true,meters=0
   const fleet=[]
   const streak=new T.MeshBasicMaterial({color:0x85e6ff,transparent:true,opacity:.61,depthWrite:false})
   const exhausts=[-1,1].map(side=>{
     const m=mesh(scene,new T.ConeGeometry(.098,1.7,10),streak,0,.335,0)
     m.rotation.x=-Math.PI/2;return m
   })
   const reduced=matchMedia('(prefers-reduced-motion: reduce)')
   el.addEventListener('webglcontextlost',()=>{active=false;el.hidden=true;canvas.style.display='block'})
   function actor(kind,x,z,w,h,base=0,lean=0){
     if(['red','taxi','jeep','violet','moto'].includes(kind)){
       let car=fleet.find(m=>!m.visible&&m.name===kind)
       if(!car){
         car=new T.Group();car.name=kind;Studio.vehicle(car,kind)
         const contact=mesh(car,circle,shade,0,.036,0);contact.rotation.x=-Math.PI/2
         contact.scale.set(kind==='moto'?.55:1.26,kind==='moto'?1.38:2.4,1)
         fleet.push(car);scene.add(car)
       }
       car.visible=true;car.position.set(x,0,z);car.rotation.z=lean
       car.rotation.y=kind==='violet'?lean*.82:0
       for(const child of car.children)if(child.name==='tire')child.rotation.x=meters/.36
       return
     }
     let a=pool[used++]
     if(!a){
       const sprite=card(scene,kind,0,0,w,h)
       const shadow=mesh(scene,circle,shade,0,.04,0);shadow.rotation.x=-Math.PI/2
       a={sprite,shadow};pool.push(a)
     }
     const {sprite,shadow}=a
     sprite.visible=shadow.visible=true
     sprite.material=material(kind,1,1,true);sprite.scale.set(w,h,1);sprite.position.set(x,base+h*.5,z);sprite.rotation.z=lean
     shadow.position.set(x,.04,z+.39);shadow.scale.set(w*.58,w*.56,1)
     if(kind==='rock'){sprite.rotation.x=-1.36;sprite.position.y=.06}
     else sprite.rotation.x=0
   }
   function resize(){
     const w=innerWidth,h=innerHeight
     renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));renderer.setSize(w,h,false)
     camera.aspect=w/h;camera.updateProjectionMatrix()
   }
   addEventListener('resize',resize);resize()
   return (dt,velocity,hero,objects,boost,lean)=>{
     if(!active)return false
     travel=(travel+velocity*dt)%150
     pieces.forEach((s,i)=>s.position.z=(i*30-travel+150)%150-45)
     meters+=velocity*dt;for(const car of fleet)car.visible=false
     used=0
     const narrow=camera.aspect<1
     camera.position.set(hero*(narrow?.78:.44),narrow?5:3.45,narrow?-10:-8.4)
     camera.lookAt(hero*.65,.85,narrow?7:8)
     camera.fov+=((boost&&!reduced.matches?65:56)-camera.fov)*(1-Math.exp(-dt*8));camera.updateProjectionMatrix()
     objects.sort((a,b)=>b.z-a.z)
     for(const o of objects){
       if(o.z< -4||o.z>100)continue
       const t=o.kind
       if(['coin','package','nitro','rock'].includes(t))actor(t==='package'?'parcel':t==='nitro'?'parcel':t,o.x,o.z,1.12,1.1,t==='rock'?0:.55)
       else actor(t,o.x,o.z,2.16,t==='taxi'?2.18:1.54)
     }
     exhausts.forEach((m,i)=>{
       m.visible=boost&&!reduced.matches
       if(m.visible){
         m.scale.y=.85+Math.sin(meters*3+i)*.22
         m.position.set(hero+(i?1:-1)*(city?.19:.68),city?.49:.335,(city?-.81:-2.1)-.85*m.scale.y)
       }
     })
     actor(city?'moto':'violet',hero,0,city?1.13:2.46,city?2.05:1.48,0,lean)
     for(let i=used;i<pool.length;i++)pool[i].sprite.visible=pool[i].shadow.visible=false
     renderer.render(scene,camera);return true
   }
 }
 return {material,panorama,street,card,racer}
})()

// Tiny Wheels cover vehicle. Units are metres, forward is +Z.
// Build once and share immutable geometry and paint across garage and race instances.
window.CityRally=(()=>{
 const T=THREE,pi=Math.PI,tau=2*pi
 const finish=(color,shine=42,specular=0x302820)=>new T.MeshPhongMaterial({color,shininess:shine,specular})
 const yellow=finish(0xda7903,48,0x49402c),blue=finish(0x071a44,65),trim=finish(0x161720,30)
 const tire=finish(0x0b0d11,12,0x15151c),glass=finish(0x0c1a2d,43,0x182839)
 const chrome=finish(0x9fa8b1,48,0xffffef),bronze=finish(0xb66d0a,42,0x605036)
 const lamp=c=>new T.MeshBasicMaterial({color:c})
 const head=lamp(0xfff3ac),lit=lamp(0xff3621),red=finish(0x780a06)
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,24,14),drum=new T.CylinderGeometry(1,1,1,32)
 function mesh(g,shape,paint,x,y,z,w=1,h=w,d=w){
   const m=new T.Mesh(shape,paint);m.position.set(x,y,z);m.scale.set(w,h,d)
   m.castShadow=true;m.receiveShadow=true;g.add(m);return m
 }
 const box=(g,c,...p)=>mesh(g,cube,c,...p)
 const oval=(g,c,...p)=>mesh(g,sphere,c,...p)
 const disk=(g,c,x,y,z,r,depth)=>{
   const m=mesh(g,drum,c,x,y,z,r,depth,r);m.rotation.x=pi/2;return m
 }
 const rim=(g,c,x,y,z,r,t,arc=tau)=>mesh(g,new T.TorusGeometry(r,t,10,40,arc),c,x,y,z)
 // Smooth coachwork sampled through longitudinal profiles. Stripes are part of
 // the curved surface, so they follow the bonnet, boot and roof without z-fighting.
 function shell(g,stops,paint,stripes){
   const curves=[1,2,3].map(k=>new T.SplineCurve(stops.map(row=>new T.Vector2(row[0],row[k]))))
   const coords=[]
   const grid=Array.from({length:31},(_,i)=>Math.sin((i/30-.5)*pi))
   const lines=[]
   for(let i=0;i<=40;i++){
     const [[z,w],[,bottom],[,top]]=curves.map(curve=>curve.getPoint(i/40).toArray())
     const row=[]
     for(let k=0;k<2;k++){
       const xs=k?[...grid].reverse():grid
       for(const u of xs){
         const arch=Math.pow(Math.max(0,1-Math.abs(u)**3.5),.46)
         const y=bottom+(top-bottom)*(.39+(k?-.39:.61)*arch)
         row.push([w*u,y,z])
       }
     }
     lines.push(row)
   }
   function addTriangle(a,b,c){
     coords.push(...a,...b,...c)
   }
   for(let i=1;i<lines.length;i++)for(let j=0;j<lines[i].length;j++){
     const next=(j+1)%lines[i].length
     const a=lines[i-1][j],b=lines[i][j],c=lines[i][next],d=lines[i-1][next]
     addTriangle(a,b,c);addTriangle(a,c,d)
   }
   const geo=new T.BufferGeometry()
   // Weld common vertices for continuous highlights.
   const points=[],index=[],seen=new Map()
   for(let i=0;i<coords.length;i+=3){
     const p=coords.slice(i,i+3),key=p.map(n=>n.toFixed(5)).join()
     if(!seen.has(key)){seen.set(key,points.length/3);points.push(...p)}
     index.push(seen.get(key))
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(index);geo.computeVertexNormals()
   let material=paint
   if(stripes){
     material=paint.clone()
     material.onBeforeCompile=shader=>{
       shader.vertexShader='varying vec3 localPaint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPaint=position;')
       shader.fragmentShader='varying vec3 localPaint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
         float side=abs(localPaint.x);
         float band=smoothstep(0.032,0.043,side)*(1.0-smoothstep(0.237,0.247,side));
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.052,.151),band);`)
     }
   }
   mesh(g,geo,material,0,0,0)
 }
 function lampCluster(g,x,y,z,r,aux){
   disk(g,trim,x,y,z,r*1.19,.064)
   rim(g,aux?trim:chrome,x,y,z+.04,r,.019)
   oval(g,head,x,y,z+.05,r*.92,r*.92,.042)
   if(aux)for(const s of [-1,1]){
     box(g,trim,x+s*r*.39,y,z+.095,.012,r*1.89,.011)
     box(g,trim,x,y+s*r*.36,z+.096,r*1.9,.009,.013)
   }
 }
 function wheel(g,side,z){
   const hub=new T.Group();hub.name='rollingWheel';hub.userData.radius=.426
   hub.position.set(.904*side,.426,z);g.add(hub)
   const axle=new T.Group();axle.rotation.y=side*pi/2;hub.add(axle)
   disk(axle,tire,0,0,0,.425,.325)
   rim(axle,tire,0,0,.122,.351,.074)
   disk(axle,bronze,0,0,.173,.279,.047);disk(axle,trim,0,0,.2,.227,.018)
   rim(axle,bronze,0,0,.21,.248,.025)
   for(let j=0;j<5;j++){
     const a=tau*j/5
     box(axle,bronze,.126*Math.cos(a),.126*Math.sin(a),.213,.214,.053,.028).rotation.z=a
   }
   disk(axle,bronze,0,0,.223,.094,.05);disk(axle,trim,0,0,.254,.052,.018)
   for(const dx of [-.08,.052])rim(axle,trim,0,0,dx,.423,.005)
 }
 function make(){
   const g=new T.Group();g.name='Sunburst GT'
   shell(g,[[-1.83,.08,.54,.78],[-1.76,.66,.32,.94],[-1.56,.91,.27,1.07],[-1.15,.986,.28,1.11],[-.44,.954,.26,1.116],[.5,.951,.26,1.068],[1.13,.983,.27,1.016],[1.55,.931,.29,.966],[1.76,.734,.31,.873],[1.84,.24,.49,.73],[1.85,.01,.56,.64]],yellow,true)
   shell(g,[[-1.42,.18,.94,1.084],[-1.19,.681,.904,1.21],[-.795,.8,.888,1.556],[-.47,.796,.87,1.63],[.126,.754,.87,1.608],[.44,.768,.84,1.446],[.832,.751,.89,1.074],[.9,.1,.96,.999]],glass,false)
   shell(g,[[-.933,.33,1.442,1.477],[-.735,.654,1.445,1.597],[-.317,.71,1.469,1.69],[.116,.659,1.47,1.659],[.335,.534,1.47,1.544],[.392,.12,1.479,1.493]],yellow,true)
   for(const side of [-1,1]){
     for(const z of [-1.13,1.13]){
       wheel(g,side,z)
       rim(g,trim,side*.93,.426,z,.498,.102,pi).rotation.y=side*pi/2
       rim(g,trim,side*1.01,.426,z,.505,.052,pi).rotation.y=side*pi/2
       for(let i=1;i<5;i++)oval(g,chrome,side*1.066,.426+.5*Math.sin(i*pi/5),z+.5*Math.cos(i*pi/5),.011,.016,.016)
     }
     box(g,trim,side*.94,.35,0,.079,.117,1.29)
     box(g,trim,side*.779,1.225,-.36,.043,.524,.071)
     oval(g,yellow,side*.693,1.25,.45,.056,.335,.064).rotation.x=-.755
     box(g,chrome,side*.943,.953,-.35,.031,.045,.193)
     box(g,trim,side*.878,1.135,.41,.295,.036,.07)
     oval(g,yellow,side*1.008,1.191,.43,.139,.093,.101)
     oval(g,glass,side*1.013,1.195,.37,.114,.07,.064)
     oval(g,yellow,side*.706,.798,1.51,.282,.292,.241)
     lampCluster(g,side*.712,.836,1.726,.175,false)
     lampCluster(g,side*.279,.552,1.883,.166,true)
     box(g,trim,side*.595,1.115,-1.432,.089,.348,.092).rotation.x=-.29
     box(g,yellow,side*.915,1.308,-1.51,.063,.19,.325)
     disk(g,trim,side*.638,.786,-1.727,.169,.096)
     disk(g,red,side*.638,.786,-1.78,.134,.032)
     rim(g,lit,side*.638,.786,-1.799,.106,.026)
     disk(g,lit,side*.638,.786,-1.807,.049,.013)
     disk(g,chrome,side*.688,.299,-1.802,.083,.16)
     disk(g,tire,side*.688,.299,-1.886,.062,.012)
   }
   oval(g,trim,0,.53,1.77,.721,.237,.09)
   for(let i=-2;i<=2;i++)box(g,chrome,0,.555+i*.057,1.862,1.235,.013,.016)
   oval(g,yellow,0,1.022,1.102,.333,.108,.409)
   oval(g,trim,0,1.041,1.407,.266,.056,.046)
   box(g,chrome,0,.309,1.793,1.33,.158,.153).rotation.x=.231
   for(let i=-1.5;i<=1.5;i++)disk(g,tire,i*.29,.318,1.878,.049,.012)
   box(g,trim,0,1.294,-1.514,1.834,.076,.247).rotation.x=.123
   box(g,yellow,0,1.33,-1.535,1.86,.045,.243).rotation.x=.123
   box(g,trim,0,.376,-1.768,1.531,.146,.15)
   box(g,trim,0,.652,-1.833,.546,.201,.024)
   const plate=document.createElement('canvas');plate.width=256;plate.height=80
   const c=plate.getContext('2d');c.fillStyle='#ffcf41';c.fillRect(0,0,256,80);c.font='900 54px system-ui';c.fillStyle='#121623';c.textAlign='center';c.fillText('MOTU 01',128,60)
   mesh(g,new T.PlaneGeometry(.496,.156),new T.MeshBasicMaterial({map:new T.CanvasTexture(plate)}),0,.654,-1.851).rotation.y=pi
   const shade=new T.MeshBasicMaterial({color:0x17101a,opacity:.53,transparent:true,depthWrite:false})
   mesh(g,new T.CircleGeometry(1,36),shade,0,.041,0,1.21,2.07,1).rotation.x=-pi/2
   return g
 }
 let original
 return ()=>original?original.clone():(original=make()).clone()
})()

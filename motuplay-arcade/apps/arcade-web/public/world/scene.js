const MPScene=(()=>{
 const images=new Map()
 function load(name){
   if(!images.has(name)){
     const img=new Image();images.set(name,img)
     img.onload=()=>{if(typeof draw==='function'&&['traffic-tangle','arrow-escape','block-mania','sort-master'].includes(slug))requestAnimationFrame(()=>draw())}
     img.src='/world/'+name+'.webp'
   }
   return images.get(name)
 }
 const slug=document.querySelector('meta[name="motuplay:game-id"]')?.content||location.pathname.split('/')[2]
 function paint(ctx,name,x,y,w,h){
   const img=load(name);if(!img.naturalWidth)return false
   ctx.drawImage(img,x,y,w,h);return true
 }
 function backdrop(ctx,name,shade=0){
   const img=load(name),w=ctx.canvas.width,h=ctx.canvas.height
   if(!img.naturalWidth)return
   const scale=Math.max(w/img.width,h/img.height)
   ctx.drawImage(img,(w-img.width*scale)/2,(h-img.height*scale)/2,img.width*scale,img.height*scale)
   if(shade){ctx.fillStyle='rgba(4,12,28,'+shade+')';ctx.fillRect(0,0,w,h)}
 }
 function shadow(ctx,x,y,w,h){
   ctx.fillStyle='rgba(32,14,4,.35)';ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()
 }
 function track(ctx,name,offset,y,h,size){
   for(let x=-(offset%size);x<ctx.canvas.width;x+=size)paint(ctx,name,x,y,size+1,h)
 }
 // Feather the outer foliage so a cropped atlas edge never travels across the sky.
 let crown
 function tree(c,x,y,w,h){
   const source=load('acacia')
   if(!source.naturalWidth)return
   if(!crown){
     crown=document.createElement('canvas')
     crown.width=source.naturalWidth;crown.height=source.naturalHeight
     const brush=crown.getContext('2d')
     brush.drawImage(source,0,0)
     brush.globalCompositeOperation='destination-in'
     const fade=brush.createLinearGradient(0,0,crown.width,0)
     fade.addColorStop(0,'transparent');fade.addColorStop(.105,'black')
     fade.addColorStop(.88,'black');fade.addColorStop(1,'transparent')
     brush.fillStyle=fade;brush.fillRect(0,0,crown.width,crown.height)
   }
   c.drawImage(crown,x,y,w,h)
 }
 function safari(c,travel,p,ground,obs,items){
   paint(c,'savanna',0,-70,960,550)
   for(let i=0;i<6;i++){
     const x=((i*312+Math.cos(i*71)*80-travel*.28)%1872+1872)%1872-360
     const w=126+(i%3)*76
     tree(c,x,414-w*.76,w,w*.76)
   }
   track(c,'sand',travel,404,140,400)
   for(let i=0;i<11;i++){
     const x=((i*137-travel)%1507+1507)%1507-190
     paint(c,'grass',x,349+Math.cos(i*45)*9,118+Math.sin(i*8)*35,72)
   }
   const grad=c.createLinearGradient(0,405,0,540)
   grad.addColorStop(0,'#60330bbc');grad.addColorStop(.34,'#ffdd9938');grad.addColorStop(1,'#3b2005a6')
   c.fillStyle=grad;c.fillRect(0,404,960,136)
   for(const it of items)paint(c,'coin',it.x-14,it.y-14,28,28)
   for(const o of obs){
     if(o.type==='branch'){
       paint(c,'acacia',o.x-100,ground-240,240,217)
       paint(c,'log',o.x-72,o.y-o.height-12,132,o.height+18)
     }else{
       shadow(c,o.x,ground,48,7)
       const rh=o.type==='rhino'
       paint(c,rh?'rhino':'rock',o.x-o.width*.61,ground-o.height,o.width*1.22,o.height)
     }
   }
   if(!p)return
   shadow(c,p.x,ground,31,6)
   if(p.isSliding)paint(c,'slide',p.x-49,p.y-39,99,40)
   else{
     const phase=p.jumpCount?3:Math.floor(travel/19)%8
     paint(c,'run'+phase,p.x-45,p.y-95,91,96)
   }
   for(let i=0;i<6;i++)paint(c,'grass',((i*228-travel*1.26)%1368+1368)%1368-225,478+i%2*19,220,115)
 }
 return {load,paint,backdrop,shadow,track,safari}
})()

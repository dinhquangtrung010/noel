const $=s=>document.querySelector(s),cfg=CHRISTMAS_CONFIG,c=$('canvas'),ctx=c.getContext('2d')
const {sin,cos,PI,random:R}=Math,T=PI*2,clamp=v=>Math.max(0,Math.min(1,v))
let w,h,H,X,Y,bg,spread=false,burst=false,curtainOpen=false,u=0,m=0,showT=0,spin=0,trail=[],snow=[],flakes=[],buttons=[],topY
let textTargets=[],textSpan=0,galaxyStars=[],shootingStars=[],sleighTrail=[],cometSparks=[],sealSparks=[],fireworks=[],curtainDust=[],summitFired=false,headerRevealed=false
const palette=['#ffbe3b','#ffd86b','#ffe89e','#ffa62b','#ff2e44','#e81c36','#ff5964','#fff7dc']
const goldPalette=['#ffa81c','#ffc436','#ffd966','#ffe999','#fff8d6','#ff941a','#ffdf80']
const treeColorWeights=[0,1,2,3,4,5,6,0,1,4,2,5,7,0,4,1,3,6,2,0]
const points=Array.from({length:6200},(_,i)=>{
 const y=.02+.95*R()**.76
 return [R()*T,(.025+.375*y)*(.26+.74*Math.sqrt(R())),y,treeColorWeights[i%treeColorWeights.length],R()**3*1.65+.58,R()*2-1,R()-.5,R()]
})
function light(g,x,y,r,color,aspect=1){
 g.save();g.translate(x,y);g.scale(1,aspect)
 let a=g.createRadialGradient(0,0,0,0,0,r)
 a.addColorStop(0,color);a.addColorStop(.36,color.slice(0,7)+'38');a.addColorStop(1,color.slice(0,7)+'00')
 g.fillStyle=a;g.fillRect(-r,-r,r*2,r*2);g.restore()
}
function sparkle(g,x,y,s,color){
 g.save();g.translate(x,y);light(g,0,0,s*1.6,color);g.fillStyle=color;g.beginPath()
 for(let i=0;i<8;i++){let r=i%2?s*.105:s;g.lineTo(cos(i*PI/4)*r,sin(i*PI/4)*r)}
 g.fill();g.restore()
}
// Paint a realistic multi-color deep-space Milky Way galaxy with cosmic dust rifts and stardust floor plane.
function buildGalaxy(){
 bg=document.createElement('canvas');bg.width=w;bg.height=h
 const b=bg.getContext('2d')
 // Deep velvety midnight-indigo space gradient like authentic deep-sky astrophotography.
 const sky=b.createLinearGradient(0,0,w*.4,h)
 sky.addColorStop(0,'#02040d');sky.addColorStop(.38,'#060b1d');sky.addColorStop(.72,'#090f24');sky.addColorStop(1,'#02040c')
 b.fillStyle=sky;b.fillRect(0,0,w,h)

 // Sweeping diagonal Milky Way spine from lower-left to upper-right.
 const bandX=p=>w*(p*1.12-.06)
 const bandY=p=>h*(.78-.62*p+.07*sin(p*PI*1.35))
 const bandAngle=p=>Math.atan2(bandY(Math.min(1,p+.02))-bandY(Math.max(0,p-.02)),bandX(Math.min(1,p+.02))-bandX(Math.max(0,p-.02)))
 const bw=Math.min(w,h)*.25

 // 1) Broad outer galactic halo (deep sapphire blue, royal indigo, amethyst violet & cyan-teal ionized arms).
 b.save();b.globalCompositeOperation='lighter'
 const outerCols=['#1842990f','#5c2ca60e','#1d78a80c','#2552b50d','#7a32b50d','#2b8fb80b']
 for(let i=0;i<32;i++){
  const p=i/31,ang=bandAngle(p)+PI/2
  const side=(i%2?1:-1)*bw*(.22+R()*.34)
  const nx=bandX(p)+cos(ang)*side,ny=bandY(p)+sin(ang)*side
  const nr=bw*(.74+.72*sin(p*PI)+R()*.32)
  light(b,nx,ny,nr,outerCols[i%outerCols.length],.58)
 }
 // 2) Warm golden-amber & dusty copper core star-clouds weaving visibly along the entire Milky Way spine!
 for(let i=0;i<22;i++){
  const p=.08+i/21*.86,ang=bandAngle(p)+PI/2
  const off=(R()-.5)*bw*.36
  const nx=bandX(p)+cos(ang)*off,ny=bandY(p)+sin(ang)*off
  const col=i%3===0?'#f2b86610':(i%3===1?'#cf78440e':'#ffda940c')
  light(b,nx,ny,bw*(.38+R()*.34),col,.52)
 }
 // Delicate multi-spectral nebulae visible on both sides of the tree (amethyst, magenta H-II knots, turquoise & amber).
 light(b,bandX(.18)-bw*.12,bandY(.18)+bw*.18,bw*.66,'#c43e8811',.58)
 light(b,bandX(.25)+bw*.2,bandY(.25)-bw*.14,bw*.62,'#e8a05212',.52)
 light(b,bandX(.32)-bw*.22,bandY(.32)+bw*.22,bw*.58,'#7c38cc11',.56)
 light(b,bandX(.68)+bw*.16,bandY(.68)-bw*.18,bw*.64,'#2ec0de11',.54)
 light(b,bandX(.75)-bw*.14,bandY(.75)+bw*.16,bw*.68,'#c9448e11',.56)
 light(b,bandX(.83)+bw*.1,bandY(.83)-bw*.1,bw*.62,'#ebae5e12',.52)
 light(b,bandX(.5),bandY(.5),bw*.95,'#ffd48a0c',.48)
 b.restore()

 // 3) Organic Great Rift interstellar dark dust lane snaking along the center of the Milky Way!
 b.save();b.globalCompositeOperation='source-over'
 for(let i=0;i<44;i++){
  const p=.04+(i/43)*.92,ang=bandAngle(p)+PI/2
  const wave=sin(p*PI*5.2)*.14*bw+(R()-.5)*bw*.18
  const dx=bandX(p)+cos(ang)*wave,dy=bandY(p)+sin(ang)*wave
  const dr=bw*(.16+R()*.22)*(.55+.65*sin(p*PI))
  const rg=b.createRadialGradient(dx,dy,dr*.08,dx,dy,dr)
  rg.addColorStop(0,'rgba(3,5,14,0.44)')
  rg.addColorStop(.55,'rgba(8,6,18,0.22)')
  rg.addColorStop(1,'rgba(3,5,14,0)')
  b.fillStyle=rg;b.beginPath();b.arc(dx,dy,dr,0,T);b.fill()
 }
 b.restore()

 // 4) Bake ~4,200 realistic spectral-class stars & dense Milky Way star-cloud dust particles.
 const starPalette=['#ffffff','#dceeff','#9ed0ff','#b8e8ff','#fff4db','#ffd996','#e4ceff','#ffbe94']
 const gCount=Math.round(Math.min(4400,Math.max(2600,w*h/230)))
 for(let i=0;i<gCount;i++){
  let sx,sy,inBand=i<gCount*.72,bandP=0
  if(inBand){
   bandP=R()
   // Split dense star clouds gently along both luminous banks of the Great Rift.
   const bank=(R()>.5?1:-1)*(.14+R()*.28)*bw*(.65+.5*sin(bandP*PI))
   const scatter=(R()+R()+R()-1.5)*bw*(.42+.45*sin(bandP*PI))
   const spreadAmt=i%3===0?scatter:bank+scatter*.58
   const angle=bandAngle(bandP)+PI/2
   sx=bandX(bandP)+cos(angle)*spreadAmt
   sy=bandY(bandP)+sin(angle)*spreadAmt
  }else{
   sx=R()*w;sy=R()*h
  }
  if(sx<0||sx>w||sy<0||sy>h)continue
  const mag=R()**3.5
  const r=.35+mag*1.75
  // Bias core stars gently warmer and outer spiral arms cooler blue-white for realistic color temperature!
  const col=inBand&&bandP>.34&&bandP<.64&&R()<.42
   ?(R()>.45?'#fff3d6':'#ffd896')
   :starPalette[Math.floor(R()*starPalette.length)]
  b.globalAlpha=(inBand?.24+.7*R():.18+.66*R())*(.42+.58*mag+.32)
  b.fillStyle=col
  b.beginPath();b.arc(sx,sy,r,0,T);b.fill()
  if(mag>.78){
   b.save();b.globalCompositeOperation='lighter';b.globalAlpha=.36
   light(b,sx,sy,r*4.6,col+'70')
   b.restore()
  }
 }
 b.globalAlpha=1

 // Glowing silvery-ivory crescent moon in the upper-right cosmos.
 const mx=w*(w<540?.82:.71),my=h*.14,mr=Math.max(12,Math.min(22,Math.min(w,h)*.027))
 b.save();b.globalCompositeOperation='lighter'
 light(b,mx,my,mr*3.6,'#7ec8ff30')
 light(b,mx,my,mr*1.8,'#fff4d842')
 b.restore()
 const moonTile=document.createElement('canvas');moonTile.width=moonTile.height=Math.ceil(mr*3)
 const mb=moonTile.getContext('2d'),mc=moonTile.width/2
 mb.fillStyle='#eef7ff';mb.beginPath();mb.arc(mc,mc,mr,0,T);mb.fill()
 mb.globalCompositeOperation='destination-out'
 mb.beginPath();mb.arc(mc+mr*.42,mc-mr*.22,mr*.88,0,T);mb.fill()
 b.drawImage(moonTile,mx-mc,my-mc)

 // Deep cosmic indigo stardust floor / subtle orbital rings anchoring the tree base, gifts & reindeer.
 const B=Y+H
 const floorGrad=b.createLinearGradient(0,B-H*.12,0,h)
 floorGrad.addColorStop(0,'#060b1d00');floorGrad.addColorStop(.45,'#09112885');floorGrad.addColorStop(1,'#030612')
 b.fillStyle=floorGrad;b.fillRect(0,B-H*.12,w,h-(B-H*.12))
 b.save();b.globalCompositeOperation='lighter'
 light(b,X,B+H*.02,H*.78,'#3a5eb820',.18)
 light(b,X,B+H*.02,H*.48,'#d492441c',.16)
 for(const ring of [.36,.52,.68,.84]){
  b.strokeStyle='#9ecbff20';b.lineWidth=1
  b.beginPath();b.ellipse(X,B+H*.025,H*ring,H*ring*.155,0,0,T);b.stroke()
 }
 // Sparkling multi-hued stardust carpet on the cosmic ground plane.
 for(let i=0;i<420;i++){
  const a=R()*T,rad=(.15+Math.sqrt(R())*.82)*H
  const gx=X+cos(a)*rad,gy=B+H*.02+sin(a)*rad*.165
  if(gx<0||gx>w||gy<0||gy>h)continue
  b.globalAlpha=.16+.55*R()
  b.fillStyle=i%3===0?'#ffe2a6':(i%3===1?'#b8deff':'#e0ccff')
  b.fillRect(gx,gy,1.2,1.2)
 }
 b.restore();b.globalAlpha=1
 curtainDust=Array.from({length:64},()=>({x:R()*w,y:R()*h,r:.7+R()*1.8,vy:-.008-R()*.016,ph:R()*T,col:R()>.35?'#ffdf94':'#ff8a9e'}))

 // Live animated twinkling stars & drifting galactic dust motes.
 const liveCount=Math.round(Math.min(280,Math.max(150,w*h/3600)))
 galaxyStars=Array.from({length:liveCount},(_,i)=>{
  const p=R(),inBand=i<liveCount*.75
  const spreadAmt=(R()+R()-1)*bw*.9
  const angle=bandAngle(p)+PI/2
  const x=inBand?bandX(p)+cos(angle)*spreadAmt:R()*w
  const y=inBand?bandY(p)+sin(angle)*spreadAmt:R()*h*.86
  return {
   x,y,r:.65+R()**2.2*1.8,phase:R()*T,speed:1.1+R()*2.4,
   drift:(R()-.5)*6,col:starPalette[i%starPalette.length],hero:i%11===0
  }
 })
 shootingStars=[]
}
function drawGalaxyLive(t,dt){
 const g=ctx
 g.save();g.globalCompositeOperation='lighter'
 for(const s of galaxyStars){
  const tw=.32+.68*(.5+.5*sin(t*s.speed+s.phase))
  const sx=(s.x+sin(t*.16+s.phase)*s.drift+w)%w
  const sy=s.y+cos(t*.14+s.phase)*s.drift*.45
  g.globalAlpha=tw*.88
  g.fillStyle=s.col
  g.beginPath();g.arc(sx,sy,s.r,0,T);g.fill()
  if(s.hero&&tw>.65)sparkle(g,sx,sy,2.4+s.r*2.4*tw,s.col)
 }
 // Occasional shooting stars gliding across the Milky Way.
 if(shootingStars.length<2&&R()<dt*.00038){
  const sx=w*(.1+R()*.75),sy=h*(.04+R()*.32),ang=.32+R()*.32
  shootingStars.push({x:sx,y:sy,vx:cos(ang)*(.42+R()*.25),vy:sin(ang)*(.42+R()*.25),life:0,max:650+R()*420})
 }
 for(let i=shootingStars.length-1;i>=0;i--){
  const st=shootingStars[i]
  st.life+=dt;st.x+=st.vx*dt;st.y+=st.vy*dt
  if(st.life>=st.max){shootingStars.splice(i,1);continue}
  const p=st.life/st.max,al=sin(PI*p)
  const tail=75*al
  const gr=g.createLinearGradient(st.x,st.y,st.x-st.vx*tail*2.2,st.y-st.vy*tail*2.2)
  gr.addColorStop(0,'#ffffff'+Math.round(al*230).toString(16).padStart(2,'0'))
  gr.addColorStop(.45,'#9ee6ff'+Math.round(al*125).toString(16).padStart(2,'0'))
  gr.addColorStop(1,'#6cb4ff00')
  g.strokeStyle=gr;g.lineWidth=1.8
  g.beginPath();g.moveTo(st.x,st.y);g.lineTo(st.x-st.vx*tail*2.2,st.y-st.vy*tail*2.2);g.stroke()
  g.globalAlpha=al;sparkle(g,st.x,st.y,3.5,'#ffffff')
 }
 g.restore()
}
// Physics-driven Santa Claus riding a gift-laden sleigh pulled by galloping reindeer across the cosmos.
const sleighPhys={route:-1,lagY:0,velY:0,pitch:0,pitchVel:0}
const starDustColors=['#ffd447','#ff5ea8','#4de8ff','#c482ff','#4effb5','#ff5268','#fff29c','#ff9a44']
function drawStar5(g,x,y,r,rot,col){
 g.save();g.translate(x,y);g.rotate(rot)
 g.fillStyle=col;g.beginPath()
 for(let j=0;j<10;j++){
  const a=j*PI/5-PI/2,rad=j%2?r*.44:r
  if(j===0)g.moveTo(cos(a)*rad,sin(a)*rad)
  else g.lineTo(cos(a)*rad,sin(a)*rad)
 }
 g.closePath();g.fill();g.restore()
}
function drawFlyingDeer(g,x,y,stride,isRudolph,diveBias=0){
 g.save();g.translate(x,y)
 // Natural bounding gallop heave & pitch.
 const bob=sin(stride)*3.8-.95*cos(stride*2)
 g.translate(0,bob)
 const tilt=-.1+.16*cos(stride)+diveBias*.18
 g.rotate(tilt)
 g.lineCap='round';g.lineJoin='round'
 // Articulated 2-segment leg kinematics (hip/shoulder -> knee/hock -> hoof).
 function gallopLeg(ox,oy,phase,front,col,lw){
  const s=sin(phase),c=cos(phase)
  let kx,ky,hx,hy
  if(front){
   // Foreleg reaches forward-high then folds neatly back under chest.
   const reach=s*9.5,lift=Math.max(0,c)*4.5
   kx=ox+4+reach*.68;ky=oy+6.5-lift*.7+Math.max(0,-s)*2.5
   hx=kx+3.5+reach*.65-Math.max(0,-c)*5.5;hy=ky+6.2-Math.max(0,s)*4.5-lift*.4
  }else{
   // Hind leg coils forward under belly then kicks powerfully backward.
   const kick=s*10.5,tuck=Math.max(0,-s)*4.5
   kx=ox-4.5+kick*.55;ky=oy+6.8-tuck*.5
   hx=kx-5.5+kick*.75;hy=ky+6.2-Math.max(0,s)*3.8-tuck*.4
  }
  g.strokeStyle=col;g.lineWidth=lw
  g.beginPath();g.moveTo(ox,oy);g.lineTo(kx,ky);g.lineTo(hx,hy);g.stroke()
  g.fillStyle='#24130c';g.beginPath();g.arc(hx,hy,1.45,0,T);g.fill()
 }
 // Far legs (shaded darker for 3D depth).
 gallopLeg(9,4,stride+.55,true,'#5b2e16',2.5)
 gallopLeg(-10,4,stride+2.95,false,'#562b14',2.6)
 // Sleek flying reindeer torso + arched neck.
 const body=g.createLinearGradient(-14,-6,18,6)
 body.addColorStop(0,'#7e4220');body.addColorStop(.55,'#ba7139');body.addColorStop(1,'#dea05e')
 g.fillStyle=body;g.beginPath()
 g.moveTo(-14,-1);g.bezierCurveTo(-8,-6.5,6,-6.5,13,-4)
 g.bezierCurveTo(18,-10.5,20,-16.5,24,-17.5)
 g.bezierCurveTo(27.5,-17.5,28.5,-13,24.5,-10)
 g.bezierCurveTo(20,-4,17,4,10,6)
 g.bezierCurveTo(0,7.2,-10,6.2,-15,2);g.closePath();g.fill()
 // Cream tail & neck ruff.
 g.fillStyle='#f8e8ce';g.beginPath();g.ellipse(-15.2,-1.2,3.4,2.1,-.35+.15*sin(stride),0,T);g.fill()
 g.beginPath();g.ellipse(16,-5,4.2,3.3,.4,0,T);g.fill()
 // Near galloping legs (chestnut).
 gallopLeg(10,3.2,stride,true,'#ad6430',2.9)
 gallopLeg(-9,3.2,stride+2.35,false,'#a45d2b',3)
 // Red harness collar & gleaming gold bell.
 g.strokeStyle='#d91b34';g.lineWidth=2.7
 g.beginPath();g.moveTo(14,-8);g.lineTo(19.2,-1.8);g.stroke()
 g.fillStyle='#ffe282';g.beginPath();g.arc(19.2,-1.2,2.2,0,T);g.fill()
 // Head facing right + ear + branching antlers.
 g.fillStyle='#c87e42';g.beginPath()
 g.ellipse(26,-16.2,6.5,3.8,.1,0,T);g.fill()
 g.fillStyle='#9e592a';g.beginPath()
 g.moveTo(22,-18.2);g.lineTo(17,-23.5);g.lineTo(21.2,-20);g.closePath();g.fill()
 // Branching antlers.
 g.strokeStyle='#ecd0a0';g.lineWidth=1.55
 g.beginPath()
 g.moveTo(23,-19);g.quadraticCurveTo(22,-27.5,26.5,-32.5)
 g.moveTo(23.2,-25);g.lineTo(29.5,-27.2)
 g.moveTo(24.2,-28.2);g.lineTo(19,-30.5)
 g.stroke()
 // Eye & Rudolph's glowing red nose!
 g.fillStyle='#1f100b';g.beginPath();g.arc(27.6,-17.2,1.05,0,T);g.fill()
 if(isRudolph){
  g.save();g.globalCompositeOperation='lighter'
  light(g,32.8,-15.6,13,'#ff2e44dd')
  g.restore()
  g.fillStyle='#ff384e';g.beginPath();g.arc(32.8,-15.6,2.4,0,T);g.fill()
  g.fillStyle='#ffd8de';g.beginPath();g.arc(32.2,-16.3,.85,0,T);g.fill()
 }else{
  g.fillStyle='#4a2018';g.beginPath();g.arc(32.2,-15.6,1.45,0,T);g.fill()
 }
 g.restore()
}
function evalSantaRoute(route,p,narrow,span){
 // Evaluate smooth path & analytical derivative for:
 // 0: Left -> Right, 1: Right -> Left, 2: Top -> Bottom (L->R dive), 3: Top -> Bottom (R->L dive).
 const baseY=narrow?h*.185:h*.235
 if(route===0){
  const x=-span+(w+span*2)*p
  const y=baseY-sin(p*PI)*(narrow?h*.038:h*.085)+sin(p*PI*2)*h*.014
  return [x,y,1]
 }
 if(route===1){
  const x=(w+span)-(w+span*2)*p
  const y=(baseY+h*.015)-sin(p*PI)*(narrow?h*.035:h*.08)-sin(p*PI*2)*h*.014
  return [x,y,-1]
 }
 // Gravity-accelerated curve for sweeping Top -> Bottom diagonal plunges.
 const u=clamp(p+.065*sin(p*PI))
 if(route===2){
  const x=-span*.45+(w+span*1.15)*u
  const y=-55+(h*.82+55)*u-sin(u*PI)*h*.065
  return [x,y,1]
 }
 const x=(w+span*.45)-(w+span*1.15)*u
 const y=-55+(h*.8+55)*u-sin(u*PI)*h*.065
 return [x,y,-1]
}
function drawSantaSleigh(t,dt){
 const cycle=11.4,active=.82
 const shift=t+1.65
 const route=Math.floor(shift/cycle)%4
 const prog=(shift%cycle)/cycle
 const sDt=Math.min(.05,dt*.001)
 if(prog>active){
  // Fade existing colorful star dust particles during the brief pause between passes.
  updateSleighTrail(dt);return
 }
 const p=prog/active
 const narrow=w<540
 const sc=Math.max(.52,Math.min(1.06,Math.min(w,h)/780))*(narrow?.86:1)
 const span=255*sc
 const [rx,ry,dir]=evalSantaRoute(route,p,narrow,span)
 const [nx,ny]=evalSantaRoute(route,Math.min(1,p+.012),narrow,span)
 const vx=(nx-rx)/.012,vy=(ny-ry)/.012
 const speedMag=Math.hypot(vx,vy)
 const targetPitch=Math.max(-.48,Math.min(.52,Math.atan2(vy,Math.max(80,Math.abs(vx)))))

 // Reset spring physics cleanly at the start of each new directional pass.
 if(sleighPhys.route!==route){
  sleighPhys.route=route;sleighPhys.lagY=0;sleighPhys.velY=0
  sleighPhys.pitch=targetPitch;sleighPhys.pitchVel=0
 }

 // Spring-damper physical coupling between the galloping reindeer team and sleigh inertia.
 const isDive=route>=2
 const stride=t*(isDive?10.2:8.8)
 const gallopForce=sin(stride)*26+sin(stride*2)*7
 sleighPhys.velY+=((gallopForce*.16-sleighPhys.lagY)*30-sleighPhys.velY*5.8)*sDt
 sleighPhys.lagY+=sleighPhys.velY*sDt
 const desiredPitch=targetPitch+sleighPhys.velY*.0042
 sleighPhys.pitchVel+=((desiredPitch-sleighPhys.pitch)*24-sleighPhys.pitchVel*6.2)*sDt
 sleighPhys.pitch+=sleighPhys.pitchVel*sDt

 const sx=rx,sy=ry+sleighPhys.lagY*sc
 const pitch=sleighPhys.pitch
 const cp=cos(pitch),sp=sin(pitch)
 // Exact world-space transformation for local points on the sleigh (works identically for L->R and mirrored R->L).
 const toWorld=(lx,ly)=>[sx+dir*(lx*cp-ly*sp)*sc,sy+(lx*sp+ly*cp)*sc]
 const [tailX,tailY]=toWorld(-60,10)
 const [runX,runY]=toWorld(-66,20)

 // Emit colorful stardust motes & tiny rotating 5-pointed stars from the tail of the sleigh.
 if(dt>0){
  const invLen=1/Math.max(1,speedMag),bx=-vx*invLen,by=-vy*invLen
  const emitCount=isDive?12:10
  for(let k=0;k<emitCount;k++){
   const fromRunner=k%2===0
   const spread=(R()-.5)*20*sc
   const ex=(fromRunner?runX:tailX)-by*spread*.6+(R()-.5)*8*sc
   const ey=(fromRunner?runY:tailY)+bx*spread*.6+(R()-.5)*8*sc
   const spd=.02+R()*.062
   const isStar5=k%5<3
   sleighTrail.push({
    x:ex,y:ey,
    vx:bx*spd+(R()-.5)*.038,
    vy:by*spd+.01+R()*.03,
    r:(isStar5?(2.4+R()*3.8):(1.1+R()*1.9))*sc,
    life:0,max:900+R()*950,
    col:starDustColors[Math.floor(R()*starDustColors.length)],
    rot:R()*T,spin:(R()-.5)*.0055,
    twinkle:R()*T,isStar5
   })
  }
 }
 updateSleighTrail(dt)

 const g=ctx
 g.save()
 g.translate(sx,sy);g.scale(dir,1);g.rotate(pitch);g.scale(sc,sc)
 // Soft magical aura around the sleigh caravan.
 g.save();g.globalCompositeOperation='lighter'
 light(g,8,0,82,'#ffcf7028',.55)
 light(g,-58,14,34,'#ffd87842',.75)
 g.restore()

 // Reins tension reacts physically to the gallop surge & vertical velocity!
 const reinSag=Math.max(2,7.5-sin(stride)*3.2-sleighPhys.velY*.12)
 const deerPos=[[96,5,0],[150,-2,1.22],[204,-9,2.45]]
 g.strokeStyle='#ffd97add';g.lineWidth=1.4
 for(let i=0;i<deerPos.length;i++){
  const [dx,dy,ph]=deerPos[i],bob=sin(stride+ph)*3.8-.95*cos((stride+ph)*2)
  const fx=i===0?14:deerPos[i-1][0]+16
  const fy=i===0?-8:deerPos[i-1][1]-3+sin(stride+deerPos[i-1][2])*3.8
  g.beginPath();g.moveTo(fx,fy);g.quadraticCurveTo((fx+dx+16)/2,(fy+dy-4+bob)/2+reinSag,dx+16,dy-4+bob);g.stroke()
 }

 // 3 galloping flying reindeer (lead deer is Rudolph with glowing red nose!).
 const diveBias=isDive?.35:0
 for(let i=0;i<deerPos.length;i++){
  const [dx,dy,ph]=deerPos[i]
  drawFlyingDeer(g,dx,dy,stride+ph,i===2,diveBias)
 }

 // ---- Ornate Gift-Laden Christmas Sleigh & Jolly Santa (with secondary inertial bounce!) ----
 const jiggle=Math.max(-3.2,Math.min(3.2,-sleighPhys.velY*.06))
 // Golden curled sleigh runners & struts.
 g.strokeStyle='#f7ca59';g.lineWidth=3.4;g.lineCap='round'
 g.beginPath()
 g.moveTo(-64,20);g.lineTo(38,20)
 g.bezierCurveTo(54,20,60,8,51,1)
 g.bezierCurveTo(45,-3,39,2,42,7)
 g.stroke()
 g.strokeStyle='#fff4c4aa';g.lineWidth=1.2;g.stroke()
 g.strokeStyle='#d4962a';g.lineWidth=2.6
 for(const rxx of [-44,-14,22]){g.beginPath();g.moveTo(rxx,20);g.lineTo(rxx+4,8);g.stroke()}

 // Overflowing toy sack & stacked colorful gift boxes with gentle inertial bounce!
 g.save();g.translate(0,jiggle*.75)
 g.fillStyle='#c99b63';g.beginPath()
 g.ellipse(-40,-10,20,17,-.15,0,T);g.fill()
 g.fillStyle='#a87842';g.beginPath()
 g.ellipse(-44,-5,14,11,-.1,0,T);g.fill()
 const sleighGifts=[
  [-52,-26,16,15,'#147a52','#f7d478'],
  [-36,-31,17,16,'#2458c9','#d4ebff'],
  [-24,-22,14,14,'#e8d4a2','#c91c34'],
  [-44,-18,15,13,'#d91e38','#ffe082']
 ]
 for(const [gx,gy,gw,gh,paper,rib] of sleighGifts){
  g.fillStyle=paper;g.fillRect(gx,gy,gw,gh)
  g.fillStyle=rib;g.fillRect(gx+gw*.42,gy,gw*.18,gh);g.fillRect(gx,gy+gh*.4,gw,gh*.18)
  g.strokeStyle=rib;g.lineWidth=1.6;g.beginPath()
  g.ellipse(gx+gw*.38,gy-1,3.2,2,-.3,0,T);g.ellipse(gx+gw*.62,gy-1,3.2,2,.3,0,T);g.stroke()
 }
 g.restore()

 // Jolly Santa Claus seated in the sleigh (leaning slightly with acceleration)!
 g.save();g.translate(0,jiggle*.45)
 g.fillStyle='#d91832';g.beginPath()
 g.ellipse(-3,-9,14,15,-.1,0,T);g.fill()
 const waveArm=sin(t*5.4)*3.2
 g.strokeStyle='#d91832';g.lineWidth=7.5;g.lineCap='round'
 g.beginPath();g.moveTo(-4,-15);g.quadraticCurveTo(-14,-28,-8+waveArm*.5,-34+waveArm*.3);g.stroke()
 g.beginPath();g.moveTo(4,-12);g.lineTo(15,-8);g.stroke()
 g.fillStyle='#ffffff';g.beginPath();g.arc(-9+waveArm*.4,-32+waveArm*.25,3.4,0,T);g.arc(14,-8,3,0,T);g.fill()
 g.fillStyle='#2b1714';g.beginPath();g.arc(-8+waveArm*.5,-35+waveArm*.3,3,0,T);g.arc(16,-8,2.8,0,T);g.fill()
 g.fillStyle='#1f161a';g.fillRect(-14,-7,22,4.5)
 g.strokeStyle='#ffdb70';g.lineWidth=1.6;g.strokeRect(-2,-7.2,6,4.8)
 g.fillStyle='#ffcfad';g.beginPath();g.arc(1,-25,7.2,0,T);g.fill()
 g.fillStyle='#ff9a9e';g.beginPath();g.arc(5,-24,1.8,0,T);g.fill()
 g.fillStyle='#1f100b';g.beginPath();g.arc(3.5,-26.5,1.1,0,T);g.fill()
 g.fillStyle='#ffffff';g.beginPath()
 g.moveTo(-4,-24);g.quadraticCurveTo(-6,-12,4,-12);g.quadraticCurveTo(11,-15,8,-23);g.closePath();g.fill()
 // Aerodynamic floppy Santa hat + bouncy white pom-pom reacting to velocity!
 const hatWave=sin(t*7.2)*2.8+jiggle*1.15
 g.fillStyle='#df1934';g.beginPath()
 g.moveTo(-6,-29);g.quadraticCurveTo(0,-42,8,-30);g.quadraticCurveTo(-8,-37,-16,-30+hatWave);g.closePath();g.fill()
 g.fillStyle='#ffffff';g.beginPath()
 g.roundRect(-7,-32,16,4.8,2.5);g.fill()
 g.beginPath();g.arc(-17,-30+hatWave,3.5,0,T);g.fill()
 g.restore()

 // Velvety crimson sleigh body with curved prow & gold trim.
 const sleighGrad=g.createLinearGradient(-56,-14,42,14)
 sleighGrad.addColorStop(0,'#8f0c1e');sleighGrad.addColorStop(.5,'#d41832');sleighGrad.addColorStop(1,'#b51128')
 g.fillStyle=sleighGrad;g.beginPath()
 g.moveTo(-58,-12);g.quadraticCurveTo(-50,-16,-36,-4)
 g.quadraticCurveTo(-10,4,14,-6)
 g.bezierCurveTo(26,-12,38,-14,44,-8)
 g.bezierCurveTo(46,4,34,12,18,12)
 g.lineTo(-42,12);g.bezierCurveTo(-56,12,-62,2,-58,-12)
 g.closePath();g.fill()
 g.strokeStyle='#ffe084';g.lineWidth=2.6;g.beginPath()
 g.moveTo(-57,-11);g.quadraticCurveTo(-48,-14,-35,-3)
 g.quadraticCurveTo(-10,5,14,-5);g.bezierCurveTo(26,-11,38,-13,43,-7);g.stroke()
 g.strokeStyle='#ffcf6299';g.lineWidth=1.5;g.beginPath()
 g.moveTo(-44,5);g.bezierCurveTo(-22,9,10,9,32,2);g.stroke()
 // Glowing prow lantern.
 g.save();g.globalCompositeOperation='lighter'
 light(g,44,-6,13,'#ffd87499')
 g.restore()
 g.fillStyle='#fff7d2';g.beginPath();g.arc(44,-6,2.2,0,T);g.fill()
 g.restore()
}
function updateSleighTrail(dt){
 const g=ctx
 g.save();g.globalCompositeOperation='lighter'
 // Colorful sparkling dust grains & tiny rotating 5-pointed stars trailing from the sleigh tail.
 for(let i=sleighTrail.length-1;i>=0;i--){
  const p=sleighTrail[i]
  p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt
  p.vy+=dt*.000018;p.rot+=p.spin*dt
  if(p.life>=p.max){sleighTrail.splice(i,1);continue}
  const al=1-p.life/p.max
  const tw=.62+.38*sin(p.life*.016+p.twinkle)
  const sz=p.r*(.35+.65*al)
  g.globalAlpha=al*tw*.95
  if(p.isStar5){
   if(al>.35)light(g,p.x,p.y,sz*2.4,p.col+'66')
   drawStar5(g,p.x,p.y,sz,p.rot,p.col)
  }else{
   // Crisp tiny multi-color diamond stardust grain.
   g.save();g.translate(p.x,p.y);g.rotate(p.rot)
   g.fillStyle=p.col
   g.beginPath();g.moveTo(0,-sz);g.lineTo(sz*.72,0);g.lineTo(0,sz);g.lineTo(-sz*.72,0);g.closePath();g.fill()
   g.restore()
  }
 }
 g.restore()
}
function resize(){
 w=innerWidth;h=innerHeight;let d=Math.min(devicePixelRatio,2)
 c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0)
 X=w/2;H=Math.min(.681*h,1.055*w);Y=.49*h-H*.5
 buildGalaxy()
 snow=Array.from({length:95},()=>[R()*w,R()*h,R()**3*1.65+.35])
 const count=Math.round(Math.min(72,Math.max(40,w*h/14000)))
 flakes=Array.from({length:count},()=>{
  const depth=R(),size=8+depth*depth*17
  return {
   x:R()*w,y:R()*h,size,kind:Math.floor(R()*3),
   vy:.018+depth*.036,vx:(R()-.5)*.009,
   sway:12+depth*24,freq:.45+R()*.75,phase:R()*T,
   rot:R()*T,spin:(R()-.5)*.0012,alpha:.48+depth*.48
  }
 })
 buildTextTargets()
}
function hitTree(px,py){
 const vy=(py-Y)/H
 if(vy<-.02||vy>.88)return false
 return Math.abs(px-X)<=H*(.08+.39*Math.max(0,vy))
}
function hitBaseGifts(px,py){
 const U=Math.min(H,w),dx=(px-X)/U,dy=(py-(Y+H))/U
 return Math.abs(dx)<=.52&&dy>=-.09&&dy<=.16
}
// Sample crisp centered "MERRY CHRISTMAS" particle targets adapted to the current viewport.
function buildTextTargets(){
 const off=document.createElement('canvas')
 const tw=Math.max(320,Math.round(w)),th=Math.max(240,Math.round(h))
 off.width=tw;off.height=th
 const b=off.getContext('2d')
 const maxW=Math.min(tw*.86,920),maxH=th*.36
 let fs=Math.round(Math.min(maxW/6.2,maxH/2.15))
 b.font='700 '+fs+'px Georgia,"Times New Roman",serif'
 const rawW=b.measureText('CHRISTMAS').width+fs*.08*8
 if(rawW>maxW){fs=Math.max(24,Math.floor(fs*(maxW/rawW)));b.font='700 '+fs+'px Georgia,"Times New Roman",serif'}
 const track=fs*.08
 textSpan=Math.min(maxW,b.measureText('CHRISTMAS').width+track*8)
 b.textAlign='center';b.textBaseline='middle';b.fillStyle='#ffffff'
 const cy=th*.47
 function drawTracked(str,cx,y,sp){
  const widths=[...str].map(ch=>b.measureText(ch).width)
  const total=widths.reduce((a,v)=>a+v,0)+sp*(str.length-1)
  let x=cx-total/2
  for(let i=0;i<str.length;i++){b.fillText(str[i],x+widths[i]/2,y);x+=widths[i]+sp}
 }
 drawTracked('MERRY',tw/2,cy-fs*.66,track*1.35)
 drawTracked('CHRISTMAS',tw/2,cy+fs*.64,track)
 const img=b.getImageData(0,0,tw,th).data
 const hits=[],step=fs<66?1:2
 const y0=Math.max(0,Math.floor(cy-fs*1.5)),y1=Math.min(th,Math.ceil(cy+fs*1.5))
 const x0=Math.max(0,Math.floor(tw/2-maxW*.56)),x1=Math.min(tw,Math.ceil(tw/2+maxW*.56))
 for(let y=y0;y<y1;y+=step){
  for(let x=x0;x<x1;x+=step){
   if(img[(y*tw+x)*4+3]>128)hits.push([x+(R()-.5)*step*.45,y+(R()-.5)*step*.45])
  }
 }
 for(let i=hits.length-1;i>0;i--){
  const j=Math.floor(R()*(i+1));[hits[i],hits[j]]=[hits[j],hits[i]]
 }
 const letterCount=hits.length?Math.floor(points.length*.84):0
 textTargets=points.map((pt,i)=>{
  const ang=pt[0]+pt[7]*1.4
  const burstR=(.26+.54*pt[7])*Math.min(tw,th)*.72
  const delay=.22*(.35*pt[2]+.65*pt[7])
  if(i<letterCount){
   const [hx,hy]=hits[i%hits.length]
   const jx=i<hits.length?0:(R()-.5)*1.2,jy=i<hits.length?0:(R()-.5)*1.2
   return {tx:hx+jx,ty:hy+jy,isText:true,ang,burstR,delay,col:goldPalette[i%goldPalette.length]}
  }
  const ha=R()*T,hr=.2+.52*Math.sqrt(R())
  return {
   tx:tw/2+cos(ha)*Math.max(textSpan*.7,tw*.38)*hr,
   ty:cy+sin(ha)*Math.max(fs*2.2,th*.26)*hr,
   isText:false,ang,burstR:burstR*1.15,delay,col:goldPalette[i%goldPalette.length]
  }
 })
}
// Pre-render 3 crisp crystalline 6-pointed snowflake designs.
function makeFlake(kind){
 const S=64,tile=document.createElement('canvas')
 tile.width=tile.height=S
 const b=tile.getContext('2d')
 b.translate(S/2,S/2)
 const halo=b.createRadialGradient(0,0,0,0,0,S*.48)
 halo.addColorStop(0,'#ffffff66');halo.addColorStop(.45,'#b8ecff26');halo.addColorStop(1,'#88d8ff00')
 b.fillStyle=halo;b.beginPath();b.arc(0,0,S*.48,0,T);b.fill()
 b.strokeStyle='#f4fbff';b.fillStyle='#ffffff';b.lineCap='round';b.lineJoin='round'
 const arm=S*.41
 for(let i=0;i<6;i++){
  b.save();b.rotate(i*PI/3)
  b.lineWidth=kind===1?1.9:1.6
  b.beginPath();b.moveTo(0,0);b.lineTo(0,-arm);b.stroke()
  if(kind===0){
   for(const [d,l,w] of [[.36,.24,1.3],[.66,.21,1.15],[.85,.12,.95]]){
    b.lineWidth=w;b.beginPath()
    b.moveTo(-arm*l,-arm*(d+l*.72));b.lineTo(0,-arm*d);b.lineTo(arm*l,-arm*(d+l*.72))
    b.stroke()
   }
  }else if(kind===1){
   b.beginPath();b.moveTo(0,-arm*.22);b.lineTo(arm*.11,-arm*.44);b.lineTo(0,-arm*.64);b.lineTo(-arm*.11,-arm*.44);b.closePath();b.stroke()
   b.lineWidth=1.15;b.beginPath()
   b.moveTo(-arm*.19,-arm*.85);b.lineTo(0,-arm*.72);b.lineTo(arm*.19,-arm*.85);b.stroke()
   b.beginPath();b.arc(0,-arm,1.6,0,T);b.fill()
  }else{
   b.lineWidth=1.2;b.beginPath()
   b.moveTo(0,-arm*.34);b.lineTo(arm*.34*sin(PI/3),-arm*.34*cos(PI/3));b.stroke()
   b.beginPath()
   b.moveTo(-arm*.2,-arm*.76);b.lineTo(0,-arm*.58);b.lineTo(arm*.2,-arm*.76);b.stroke()
   b.beginPath()
   b.moveTo(-arm*.13,-arm*.98);b.lineTo(0,-arm*.86);b.lineTo(arm*.13,-arm*.98);b.stroke()
  }
  b.restore()
 }
 b.beginPath();b.arc(0,0,2.2,0,T);b.fill()
 return tile
}
const flakeSprites=[0,1,2].map(makeFlake)
function drawFlakes(t,dt){
 const g=ctx
 g.save();g.globalCompositeOperation='source-over'
 for(const p of flakes){
  p.y+=dt*p.vy;p.x+=dt*p.vx;p.rot+=dt*p.spin
  if(p.y>h+p.size){p.y=-p.size;p.x=R()*w}
  if(p.x<-p.size)p.x=w+p.size
  else if(p.x>w+p.size)p.x=-p.size
  const sx=p.x+sin(t*p.freq+p.phase)*p.sway
  g.save();g.translate(sx,p.y);g.rotate(p.rot)
  g.globalAlpha=p.alpha*(.82+.18*sin(t*2.1+p.phase))
  g.drawImage(flakeSprites[p.kind],-p.size/2,-p.size/2,p.size,p.size)
  g.restore()
 }
 g.restore()
}
resize();addEventListener('resize',resize)
// Paint individual sprays of needles once, then rotate the boughs around the trunk.
function pineSpray(tone){
 const tile=document.createElement('canvas')
 tile.width=480;tile.height=240
 const b=tile.getContext('2d')
 b.lineCap='round'
 function line(x,y,u,v,width,color){
  b.beginPath();b.moveTo(x,y);b.lineTo(u,v);b.strokeStyle=color;b.lineWidth=width;b.stroke()
 }
 const greens=['#051011','#0a1c19','#102620','#17332a','#214135','#36584a']
 line(0,94,440,134,10,'#0e241b')
 for(let i=0;i<60;i++){
  const q=i/60,side=i%2?1:-1,x=402*q,y=94+40*q+23*sin(q*PI)
  const dx=(1-q*.68)*(70+R()*62),dy=side*(.9-q*.61)*(52+R()*55)
  line(x,y,x+dx,y+dy,4,greens[1])
  for(let n=0;n<40;n++){
   const k=R(),sx=x+dx*k,sy=y+dy*k
   const a=Math.atan2(dy,dx)+(R()-.5)*2.18,len=13+R()*26
   const shade=Math.min(5,Math.floor(R()*2.8+tone+k*.84+q*.64))
   line(sx,sy,sx+cos(a)*len,sy+sin(a)*len,1.5+R()*2.4,greens[shade])
  }
 }
 return tile
}
const sprays=[0,.4,.85,1.15].map(pineSpray)
const tiers=Array.from({length:18},(_,i)=>{
 const y=.058+i*.0545
 const branches=10+Math.floor(i*.62)
 return Array.from({length:branches},(_,j)=>({
  angle:j*T/branches+i*2.4+R()*.12,
  radius:(.042+y*.368)*(.88+.2*R()),drop:.044+y*.082+.028*R(),y
 }))
})
function drawPine(t,f,dim=1){
 if(f>=1||dim<=.005)return
 const g=ctx,S=H*(1-f)
 g.save()
 g.globalCompositeOperation='source-over';g.globalAlpha=(1-f)*.68*dim
 g.translate(X,Y+H*.49*f)
 g.fillStyle='#3d2416';g.fillRect(-S*.022,0,S*.044,S*.98)
 for(let i=tiers.length-1;i>=0;i--){
  const level=tiers[i]
  for(const b of level){b.a=b.angle+spin+t*.085;b.z=sin(b.a)}
  level.sort((a,b)=>a.z-b.z)
  for(const b of level){
   const dx=b.radius*cos(b.a),dy=b.drop+b.radius*b.z*.127
   const len=Math.hypot(dx,dy),thickness=.04+.094*b.y
   g.save()
   g.translate(0,S*(b.y-b.drop))
   g.rotate(Math.atan2(dy,dx))
   if(dx<0)g.scale(1,-1)
   const tile=sprays[Math.min(3,Math.floor((b.z+1)*1.36))]
   g.drawImage(tile,0,-S*thickness*.46,S*len*1.12,S*thickness)
   g.restore()
  }
 }
 g.restore()
}
// Horizontal offset, depth, width and angle of each parcel at rest.
const parcels=[
 [-.351,-.047,.135,-2],[-.368,.053,.115,2],
 [-.154,.07,.132,1],[.055,.1,.126,-1],
 [.334,-.04,.14,2],[.316,.063,.156,1]
]
function place(el,x,y,size){
 el.style.left=x+'px';el.style.top=y+'px';el.style.setProperty('--size',size+'px')
}
function drawStar(x,y,r,t){
 let g=ctx;g.save();g.translate(x,y);light(g,0,0,r*2.45,'#ffa647');light(g,0,0,r*1.48,'#ffda74');for(let i=0;i<10;i++){
 let a=i*PI/5-PI/2,b=a+PI/5
 g.beginPath();g.moveTo(0,0);g.lineTo(cos(a)*r*(i%2?.5:1),sin(a)*r*(i%2?.5:1));g.lineTo(cos(b)*r*(i%2?1:.5),sin(b)*r*(i%2?1:.43));g.fillStyle=i%2?'#ffbc49':'#fff6bb';g.fill()
 }sparkle(g,0,0,r*.52,'#ffffff');g.restore()
}
const ornaments=Array.from({length:164},(_,i)=>({
 y:.046+.91*Math.sqrt((i+.15)/164),a:i*2.39996,
 radius:.006+.013*(.5+.5*sin(i*17.165))**1.7,kind:i%7%3
}))
const glass=[
 ['#ffd0bd','#e54041','#8e0e1d','#410914'],
 ['#fffce5','#ffdb79','#ba7a1f','#684211'],
 ['#ffffff','#fffdf0','#bec6be','#596566']
]
function drawBulbs(t,f,wakeY=-1){
 if(f>=1)return
 const g=ctx,S=H*(1-f)
 g.save()
 for(const b of ornaments){
  const a=b.a+spin+t*.085,z=sin(a)
  if(z<-.14)continue
  const r=(.039+.329*b.y)*S,x=X+cos(a)*r,y=Y+S*(b.y+.03*z*b.y),size=b.radius*S
  const wk=wakeY<0?1:(.16+.84*clamp((b.y-wakeY+.08)/.1))
  g.globalAlpha=clamp((z+.14)*7)*(1-f)*wk
  const colors=glass[b.kind]
  light(g,x,y,2*size,colors[2]+'65')
  g.fillStyle='#dca857';g.fillRect(x-size*.24,y-size*1.23,size*.48,size*.38)
  const grad=g.createRadialGradient(x-size*.25,y-size*.42,0,x,y,size)
  colors.forEach((col,j)=>grad.addColorStop([0,.36,.82,1][j],col))
  g.beginPath();g.arc(x,y,size,0,T);g.fillStyle=grad;g.fill()
  g.fillStyle='#ffffffab';g.beginPath();g.ellipse(x-size*.29,y-size*.5,size*.28,size*.12,-.32,0,T);g.fill()
  g.fillStyle='#fff2c570';g.fillRect(x+size*.46,y-size*.42,size*.17,size*.26)
 }
 g.restore()
}
// Pre-render festive satin ribbon bows and Christmas stockings to hang on the tree boughs.
function makeTreeBow(kind){
 const cv=document.createElement('canvas');cv.width=120;cv.height=104
 const b=cv.getContext('2d')
 const [lightC,midC,darkC,trimC]=kind===0
  ?['#ff4a5c','#c4142b','#6e0817','#f7d582']
  :['#fff0b5','#e09b2f','#824a0a','#fff7d8']
 const grad=(x0,y0,x1,y1)=>{
  const gr=b.createLinearGradient(x0,y0,x1,y1)
  gr.addColorStop(0,lightC);gr.addColorStop(.55,midC);gr.addColorStop(1,darkC);return gr
 }
 b.lineCap='round';b.lineJoin='round'
 // Soft shadow behind bow.
 b.save();b.translate(60,46);b.scale(1,.8)
 const sh=b.createRadialGradient(0,0,6,0,0,46)
 sh.addColorStop(0,'#00000066');sh.addColorStop(1,'#00000000')
 b.fillStyle=sh;b.beginPath();b.arc(0,0,46,0,T);b.fill();b.restore()
 // Two flowing swallowtail ribbon streamers.
 for(const side of [-1,1]){
  b.save();b.translate(60,40);b.scale(side,1)
  b.fillStyle=grad(2,0,28,54);b.beginPath()
  b.moveTo(4,2);b.quadraticCurveTo(22,20,32,52);b.lineTo(20,45);b.lineTo(13,56)
  b.quadraticCurveTo(8,28,0,6);b.closePath();b.fill()
  b.strokeStyle=trimC;b.lineWidth=1.4;b.beginPath()
  b.moveTo(4,4);b.quadraticCurveTo(20,21,29,48);b.stroke()
  b.restore()
 }
 // Twin plump satin bow loops with recessed inner fold shadows.
 for(const side of [-1,1]){
  b.save();b.translate(60,36);b.scale(side,1)
  b.fillStyle=grad(4,-24,48,14);b.beginPath()
  b.moveTo(4,0);b.bezierCurveTo(18,-28,52,-26,50,-2);b.bezierCurveTo(48,18,22,18,4,6);b.closePath();b.fill()
  b.fillStyle=darkC+'b0';b.beginPath()
  b.moveTo(8,1);b.bezierCurveTo(22,-10,38,-8,38,1);b.bezierCurveTo(36,9,20,8,8,4);b.closePath();b.fill()
  b.strokeStyle=trimC;b.lineWidth=1.6;b.beginPath()
  b.moveTo(7,-3);b.bezierCurveTo(20,-24,46,-21,46,-2);b.stroke()
  b.restore()
 }
 // Center satin knot with highlight.
 b.fillStyle=grad(50,26,70,48);b.beginPath()
 b.roundRect(51,28,18,17,7);b.fill()
 b.strokeStyle=trimC;b.lineWidth=1.2;b.stroke()
 b.fillStyle='#ffffff66';b.beginPath();b.ellipse(57,33,4,2.2,-.3,0,T);b.fill()
 return cv
}
function makeStocking(kind){
 const cv=document.createElement('canvas');cv.width=110;cv.height=132
 const b=cv.getContext('2d')
 b.lineCap='round';b.lineJoin='round'
 // Golden hanging loop at top-left.
 b.strokeStyle='#f5cf76';b.lineWidth=3.2;b.beginPath()
 b.arc(44,16,8,PI*.75,PI*2.25);b.stroke()
 // Soft drop shadow.
 b.fillStyle='#00000044';b.beginPath()
 b.ellipse(56,118,32,8,0,0,T);b.fill()
 // Plush stocking boot silhouette (facing left).
 const bodyGrad=b.createLinearGradient(28,34,86,112)
 if(kind===0){
  bodyGrad.addColorStop(0,'#e82740');bodyGrad.addColorStop(.58,'#b51127');bodyGrad.addColorStop(1,'#6b0715')
 }else{
  bodyGrad.addColorStop(0,'#d41c35');bodyGrad.addColorStop(.55,'#9e0e22');bodyGrad.addColorStop(1,'#5e0613')
 }
 b.fillStyle=bodyGrad;b.beginPath()
 b.moveTo(38,36);b.lineTo(74,36);b.lineTo(78,86)
 b.bezierCurveTo(80,104,70,116,52,118)
 b.bezierCurveTo(32,120,16,112,18,98)
 b.bezierCurveTo(19,86,32,82,42,80)
 b.lineTo(38,36);b.closePath();b.fill()
 // Cream/gold heel and toe patches.
 b.fillStyle=kind===0?'#f7e2b8':'#146c48'
 b.beginPath();b.ellipse(27,102,11,13,.35,0,T);b.fill()
 b.beginPath();b.ellipse(73,94,9,11,-.3,0,T);b.fill()
 // Re-clip clean inner accent stripe on stocking leg.
 b.strokeStyle=kind===0?'#f7d582':'#f6d586';b.lineWidth=3;b.beginPath()
 b.moveTo(40,56);b.lineTo(75,56);b.stroke()
 b.strokeStyle='#fff4d2aa';b.lineWidth=1.4;b.beginPath()
 b.moveTo(41,62);b.lineTo(76,62);b.stroke()
 // Warm rim highlight along leg.
 b.strokeStyle='#ff9ea855';b.lineWidth=2;b.beginPath()
 b.moveTo(43,40);b.lineTo(45,78);b.stroke()
 // Fluffy white faux-fur cuff at top.
 const cuff=b.createLinearGradient(32,20,82,42)
 cuff.addColorStop(0,'#ffffff');cuff.addColorStop(.65,'#eef6fa');cuff.addColorStop(1,'#c6d8e4')
 b.fillStyle=cuff;b.beginPath()
 b.roundRect(32,21,48,20,8);b.fill()
 // Subtle fluffy scallops along bottom of cuff.
 for(let i=0;i<5;i++){b.beginPath();b.arc(38+i*9,39,5.5,0,T);b.fill()}
 b.strokeStyle='#b4cad866';b.lineWidth=1.2;b.strokeRect(34,23,44,14)
 // Holly leaves & red berry garnish on cuff for festive detail.
 b.fillStyle='#19784d';b.beginPath()
 b.ellipse(66,30,8,3.8,-.45,0,T);b.ellipse(73,34,7.5,3.5,.38,0,T);b.fill()
 b.fillStyle='#e5243b';b.beginPath()
 b.arc(65,33,3.2,0,T);b.arc(70,31,2.8,0,T);b.fill()
 b.fillStyle='#ffffffbb';b.beginPath();b.arc(64,32,1,0,T);b.fill()
 return cv
}
const bowSprites=[0,1].map(makeTreeBow),stockingSprites=[0,1].map(makeStocking)
const bowPins=[
 [.16,1.55,0],[.22,2.45,1],[.23,.52,0],[.21,4.62,1],
 [.35,.40,0],[.44,1.72,0],[.49,2.78,1],[.46,3.88,0],
 [.58,.92,1],[.59,5.22,0],[.67,1.88,0],[.76,.98,1],
 [.82,2.05,0],[.85,1.22,0],[.89,2.72,1],[.89,.32,0]
]
const stockingPins=[
 [.33,1.74,0],[.46,.84,1],[.61,2.22,0],[.74,1.42,1],
 [.86,.62,0],[.87,2.32,1],[.52,4.18,0],[.72,5.08,1]
]
function drawTreeDecor(t,f,wakeY=-1){
 if(f>=1)return
 const g=ctx,S=H*(1-f)
 g.save();g.globalCompositeOperation='source-over'
 for(let i=0;i<bowPins.length;i++){
  const [py,a0,kind]=bowPins[i],a=a0+spin+t*.085,z=sin(a)
  if(z<-.14)continue
  const wk=wakeY<0?1:(.14+.86*clamp((py-wakeY+.08)/.1))
  const vis=clamp((z+.14)*7)*(1-f)*wk
  const r=(.042+.342*py)*S,x=X+cos(a)*r,y=Y+H*.49*f+S*(py+.03*z*py)
  const size=S*(.052+.016*py)*(.86+.14*z)
  g.save();g.globalAlpha=vis;g.translate(x,y);g.rotate(.06*sin(t*1.4+i))
  g.drawImage(bowSprites[kind],-size*.55,-size*.45,size*1.1,size*.95)
  g.restore()
 }
 for(let i=0;i<stockingPins.length;i++){
  const [py,a0,kind]=stockingPins[i],a=a0+spin+t*.085,z=sin(a)
  if(z<-.14)continue
  const wk=wakeY<0?1:(.14+.86*clamp((py-wakeY+.08)/.1))
  const vis=clamp((z+.14)*7)*(1-f)*wk
  const r=(.044+.344*py)*S,x=X+cos(a)*r,y=Y+H*.49*f+S*(py+.03*z*py)
  const size=S*(.068+.016*py)*(.88+.12*z)
  g.save();g.globalAlpha=vis;g.translate(x,y);g.rotate(.08*sin(t*1.25+i*1.9))
  g.drawImage(stockingSprites[kind],-size*.42,-size*.12,size*.85,size*1.02)
  g.restore()
 }
 g.restore()
}
const lamps=Array.from({length:112},(_,i)=>({v:(Math.sqrt(1+63*i/112)-1)/7,phase:R()*T,lane:(R()-.5)*1.15}))
function coil(v,t){
 const a=v*T*5.65+spin+t*.085+.7,z=sin(a),r=.054+.378*v
 return [X+H*cos(a)*r,Y+H*(.017+v*.908+z*r*.116),z]
}
function ribbonTaper(v){
 const head=clamp(.32+v*11),tail=clamp((1-v)*7.5)
 return head*tail*tail*(3-2*tail)
}
function ribbonHalf(v,z,t){
 return H*(.018+.033*v)*ribbonTaper(v)*(.82+.18*cos(22*v-t*.65))*(.52+.48*Math.abs(z))
}
function drawSilk(t,f,front,vMin=0){
 if(f>=1||vMin>=1)return
 const g=ctx
 g.save();g.globalAlpha=(1-f)*(front?.94:.48)
 // Wide, airy veil of warm golden light with gossamer translucency.
 const glaze=[[-1,1,'#ff98181f'],[-.72,.72,'#ffae261a']]
 const glow=[[-1.65,1.65,'#ff8e140d'],[-1.3,1.3,'#ffa42414'],
  [-1,1,'#ffba381c'],[-.78,.68,'#ffce541a'],[-.46,.28,'#ffe27c18'],
  [-1.02,-.92,'#ffdf782e'],[-1,-.965,'#fff4bd3c'],[.91,1.02,'#ffd46826']]
 let arc=[]
 function fillStrip(lo,hi,color){
  g.beginPath()
  for(const [x,y,r] of arc)g.lineTo(x,y+r*lo)
  for(let j=arc.length-1;j>=0;j--){
   const [x,y,r]=arc[j];g.lineTo(x,y+r*hi)
  }
  g.closePath();g.fillStyle=color;g.fill()
 }
 function fillWave(phase,amp,thick,color){
  g.beginPath()
  for(const [x,y,r,v] of arc){const c=amp*sin(12*v-t*.85+phase);g.lineTo(x,y+r*(c-thick))}
  for(let j=arc.length-1;j>=0;j--){
   const [x,y,r,v]=arc[j],c=amp*sin(12*v-t*.85+phase);g.lineTo(x,y+r*(c+thick))
  }
  g.closePath();g.fillStyle=color;g.fill()
 }
 function band(){
  if(arc.length<2)return
  g.globalCompositeOperation='source-over'
  for(const [lo,hi,color] of glaze)fillStrip(lo,hi,color)
  g.globalCompositeOperation='lighter'
  for(const [lo,hi,color] of glow)fillStrip(lo,hi,color)
  fillWave(0,.38,.18,'#ffd45e1c')
  fillWave(2.1,.3,.09,'#ffefa024')
 }
 for(let i=0;i<=900;i++){
  const v=i/900
  if(v<vMin){if(arc.length){band();arc=[]}continue}
  const [x,y,z]=coil(v,t)
  const half=ribbonHalf(v,z,t)
  if((z>=0)===front)arc.push([x,y,half,v])
  else if(arc.length){arc.push([x,y,half,v]);band();arc=[]}
 }
 band()
 g.globalCompositeOperation='lighter'
 for(let i=0;i<lamps.length;i++){
  const lamp=lamps[i]
  if(lamp.v<vMin)continue
  const [x,y,z]=coil(lamp.v,t)
  if((z>=0)!==front)continue
  const tip=ribbonTaper(lamp.v)
  if(tip<.15)continue
  const ly=y+ribbonHalf(lamp.v,z,t)*lamp.lane
  const shimmer=.68+.32*sin(t*1.9+lamp.phase)
  const s=H*(i%5===0?.005:.0021)*shimmer*tip
  light(g,x,ly,s*3.5,'#ffaa3380')
  g.beginPath();g.arc(x,ly,s,0,T);g.fillStyle='#fff4ccdd';g.fill()
  if(i%5===0)sparkle(g,x,ly,s*1.8,'#ffdf8acc')
 }
 for(let i=0;i<1900;i++){
  const v=(i*.618034+t*.014)%1
  if(v<vMin)continue
  const [x,y,z]=coil(v,t)
  if((z>=0)!==front)continue
  const half=ribbonHalf(v,z,t)
  if(half<.6)continue
  g.fillStyle=i%3?'#ffd5706e':'#ffefaa58'
  g.fillRect(x+H*.006*sin(i),y+half*.48*(sin(i*73+v*19)+cos(i*31)),1,1)
 }
 g.restore()
}
// Smaller wrapped parcels around the six selectable presents.
const smallGifts=Array.from({length:42},(_,i)=>{
 const a=i*2.4
 return [cos(a)*(.34+.12*R()),sin(a)*.07+.024,.022+R()*.052,i%4]
})
function drawPresents(f){
 const g=ctx,U=Math.min(H,w)
 g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1-f
 for(const [dx,dy,s,k] of smallGifts){
  if(dy<.03&&Math.abs(dx)<.22&&Math.abs(dx)>.055)continue
  const x=X+dx*U,y=Y+H+dy*U,d=s*U
  g.save();g.translate(x,y);g.rotate(dx*.28)
  light(g,0,d*.35,d,'#210609b0',.28)
  const paper=['#991934','#146545','#e4d3ad','#b31f2f'][k],tape=k===2?'#9f2331':'#efd18c'
  function face(color,...points){
   g.beginPath()
   for(let j=0;j<points.length;j+=2)g.lineTo(points[j]*d,points[j+1]*d)
   g.closePath();g.fillStyle=color;g.fill()
  }
  face(paper,-.5,-.34,.2,-.28,.5,-.44,.5,.3,.2,.45,-.5,.38)
  face(tape,-.24,-.34,-.11,-.33,-.11,.42,-.24,.41)
  face(tape,.31,-.36,.36,-.39,.36,.38,.31,.4)
  face('#0004',.2,-.28,.5,-.44,.5,.3,.2,.45)
  face(paper,-.5,-.34,-.19,-.5,.5,-.44,.2,-.28)
  face('#ffffff44',-.5,-.34,-.19,-.5,.5,-.44,.2,-.28)
  face(tape,-.24,-.32,.06,-.48,.19,-.47,-.11,-.31)
  face(tape,-.4,-.39,-.31,-.44,.4,-.38,.31,-.34)
  g.restore()

 }
 g.restore()
}
// Paint a standing reindeer buck and a cozy resting doe/fawn once onto offscreen canvases.
function paintBuck(){
 const cv=document.createElement('canvas');cv.width=320;cv.height=360
 const b=cv.getContext('2d')
 b.lineCap='round';b.lineJoin='round'
 const fur=(x0,y0,x1,y1,c0,c1,c2)=>{
  const gr=b.createLinearGradient(x0,y0,x1,y1)
  gr.addColorStop(0,c0);gr.addColorStop(.52,c1);gr.addColorStop(1,c2);return gr
 }
 // Soft cast shadow on the golden snow.
 b.save();b.translate(170,331);b.scale(1,.18)
 const sh=b.createRadialGradient(0,0,8,0,0,92)
 sh.addColorStop(0,'#1c0c088a');sh.addColorStop(.68,'#1c0c0836');sh.addColorStop(1,'#1c0c0800')
 b.fillStyle=sh;b.beginPath();b.arc(0,0,92,0,T);b.fill();b.restore()

 // Antler helper (organic branching rack).
 function antler(ox,oy,scaleX,col,rim){
  b.save();b.translate(ox,oy);b.scale(scaleX,1)
  const strokes=[
   [[0,0, 6,-28, 22,-54, 4,-84],5.2],
   [[3,-21, -18,-30, -34,-42, -44,-50],3.6],
   [[-25,-36, -28,-46, -30,-52, -33,-57],2.2],
   [[11,-42, 24,-54, 34,-64, 38,-74],3.1],
   [[10,-62, -4,-70, -14,-76, -21,-80],2.5],
   [[6,-72, 12,-80, 16,-86, 18,-90],2.1]
  ]
  for(const [p,w] of strokes){
   b.beginPath();b.moveTo(p[0],p[1]);b.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7])
   b.strokeStyle='#2c180b66';b.lineWidth=w+2.1;b.stroke()
   b.strokeStyle=col;b.lineWidth=w;b.stroke()
   if(rim){b.strokeStyle=rim;b.lineWidth=w*.38;b.stroke()}
  }
  b.restore()
 }
 // Far antler (behind head).
 antler(103,95,1.02,'#7c5432','#c4966455')
 // Far ear.
 b.fillStyle='#6c3d22';b.beginPath()
 b.moveTo(104,98);b.quadraticCurveTo(116,80,127,76);b.quadraticCurveTo(123,93,108,103);b.closePath();b.fill()

 // Far legs (darker umber for depth).
 function leg(path,col,hoofX,hoofY){
  b.fillStyle=col;b.beginPath();b.moveTo(path[0],path[1])
  for(let i=2;i<path.length;i+=2)b.lineTo(path[i],path[i+1])
  b.closePath();b.fill()
  // Cream fetlock sock & dark cloven hoof.
  b.fillStyle='#dfd0b6a8';b.fillRect(hoofX-3,hoofY-12,9,6)
  b.fillStyle='#24130c';b.beginPath()
  b.moveTo(hoofX-6,hoofY+1);b.lineTo(hoofX+8,hoofY+1);b.lineTo(hoofX+6,hoofY-7);b.lineTo(hoofX-2,hoofY-7);b.closePath();b.fill()
 }
 leg([116,210, 134,212, 114,264, 96,316, 87,316, 102,262],fur(98,210,98,320,'#6b3c21','#502b17','#381d0f'),91,323)
 leg([202,208, 224,210, 232,262, 220,316, 211,316, 218,264],fur(210,208,210,320,'#663920','#4d2916','#351b0e'),215,323)

 // Fluffy tail.
 b.fillStyle='#f6e6cc';b.beginPath()
 b.moveTo(244,186);b.quadraticCurveTo(266,174,268,184);b.quadraticCurveTo(263,200,244,202);b.closePath();b.fill()
 b.fillStyle='#8c532b';b.beginPath()
 b.moveTo(244,185);b.quadraticCurveTo(261,176,266,181);b.quadraticCurveTo(256,190,244,193);b.closePath();b.fill()

 // Main torso + arched neck silhouette (natural withers & graceful saddle curve).
 b.fillStyle=fur(96,120,232,248,'#cf8c4e','#99582b','#5e3117')
 b.beginPath()
 b.moveTo(96,124)
 b.bezierCurveTo(116,112, 124,136, 136,166)
 b.bezierCurveTo(160,180, 198,179, 228,167)
 b.bezierCurveTo(252,167, 256,196, 245,218)
 b.bezierCurveTo(234,230, 212,232, 198,229)
 b.bezierCurveTo(170,232, 140,232, 118,225)
 b.bezierCurveTo(96,216, 94,188, 96,162)
 b.bezierCurveTo(94,142, 88,132, 96,124)
 b.closePath();b.fill()

 // Warm creamy underbelly & subtle dappled back sheen.
 b.fillStyle='#ebd2ae68';b.beginPath()
 b.moveTo(122,223);b.quadraticCurveTo(164,234,204,225);b.quadraticCurveTo(166,217,124,214);b.closePath();b.fill()
 b.fillStyle='#ffda9638';b.beginPath()
 b.moveTo(136,174);b.bezierCurveTo(168,180,204,177,230,172);b.bezierCurveTo(206,184,166,186,138,180);b.closePath();b.fill()

 // Near hind leg with anatomical thigh & hock.
 b.fillStyle=fur(210,185,235,326,'#b36d37','#854922','#542c14')
 b.beginPath()
 b.moveTo(206,196);b.bezierCurveTo(222,182, 248,186, 249,212)
 b.bezierCurveTo(249,234, 249,254, 246,268)
 b.lineTo(239,322);b.lineTo(230,322);b.lineTo(234,267)
 b.bezierCurveTo(222,246, 210,226, 206,196)
 b.closePath();b.fill()
 b.fillStyle='#eedfc7cc';b.fillRect(229,313,10,6)
 b.fillStyle='#24130c';b.beginPath()
 b.moveTo(226,330);b.lineTo(242,330);b.lineTo(240,321);b.lineTo(230,321);b.closePath();b.fill()

 // Near front leg.
 b.fillStyle=fur(108,194,126,326,'#bf793f','#8f5127','#5a2f16')
 b.beginPath()
 b.moveTo(108,200);b.bezierCurveTo(120,196, 134,204, 134,222)
 b.lineTo(129,272);b.lineTo(129,322);b.lineTo(120,322);b.lineTo(118,272)
 b.bezierCurveTo(112,246, 106,224, 108,200)
 b.closePath();b.fill()
 b.fillStyle='#eedfc7cc';b.fillRect(119,313,10,6)
 b.fillStyle='#24130c';b.beginPath()
 b.moveTo(116,330);b.lineTo(132,330);b.lineTo(130,321);b.lineTo(120,321);b.closePath();b.fill()

 // Fluffy reindeer cream neck/chest ruff.
 b.fillStyle=fur(82,132,126,214,'#fff4e0','#ebd3b0','#c49a6c')
 b.beginPath()
 b.moveTo(90,136)
 b.bezierCurveTo(80,152, 84,174, 92,188)
 b.quadraticCurveTo(88,196, 98,204)
 b.quadraticCurveTo(98,214, 112,216)
 b.quadraticCurveTo(124,202, 122,182)
 b.bezierCurveTo(118,162, 110,144, 98,132)
 b.closePath();b.fill()

 // Festive crimson scarf & gleaming gold jingle bell.
 b.fillStyle='#961024';b.beginPath()
 b.moveTo(91,148);b.quadraticCurveTo(80,168,75,186);b.lineTo(86,189);b.quadraticCurveTo(92,172,100,152);b.closePath();b.fill()
 b.fillStyle='#c41832';b.beginPath()
 b.moveTo(96,149);b.quadraticCurveTo(92,173,88,193);b.lineTo(100,195);b.quadraticCurveTo(104,175,107,153);b.closePath();b.fill()
 b.fillStyle='#f6cf78';b.fillRect(76,184,10,2.5);b.fillRect(89,190,11,2.5)
 b.fillStyle=fur(86,136,130,154,'#dd233d','#b5142b','#790b1b')
 b.beginPath()
 b.moveTo(87,138);b.quadraticCurveTo(107,147,127,145);b.lineTo(130,155);b.quadraticCurveTo(107,158,86,149);b.closePath();b.fill()
 b.strokeStyle='#f7d586aa';b.lineWidth=1.6;b.beginPath()
 b.moveTo(88,144);b.quadraticCurveTo(108,153,128,150);b.stroke()
 // Gold jingle bell.
 const bell=b.createRadialGradient(90,153,1,92,156,8.5)
 bell.addColorStop(0,'#fffad2');bell.addColorStop(.45,'#f7c044');bell.addColorStop(1,'#8c4f0a')
 b.fillStyle=bell;b.beginPath();b.arc(92,156,7.5,0,T);b.fill()
 b.strokeStyle='#6e3b05';b.lineWidth=1.2;b.beginPath();b.moveTo(87,158);b.lineTo(96,158);b.stroke()

 // Noble head facing left.
 b.fillStyle=fur(50,96,112,134,'#d9985a','#a46031','#6b381b')
 b.beginPath()
 b.moveTo(106,100)
 b.bezierCurveTo(96,90, 82,94, 72,102)
 b.bezierCurveTo(60,106, 49,110, 46,117)
 b.bezierCurveTo(45,124, 53,129, 64,129)
 b.bezierCurveTo(78,129, 92,131, 102,126)
 b.bezierCurveTo(114,120, 114,108, 106,100)
 b.closePath();b.fill()
 // Soft pale muzzle & chin.
 b.fillStyle='#f0d9b8cc';b.beginPath()
 b.ellipse(57,122,10,6.2,-.15,0,T);b.fill()
 // Festive warm rosy-berry nose with gloss highlight.
 const nose=b.createRadialGradient(47,114,1,49,116,6.5)
 nose.addColorStop(0,'#ff8d96');nose.addColorStop(.45,'#c72638');nose.addColorStop(1,'#6b101b')
 b.fillStyle=nose;b.beginPath();b.ellipse(49,116,5.6,4.5,-.2,0,T);b.fill()
 b.fillStyle='#ffffffcc';b.beginPath();b.arc(47.2,114.2,1.5,0,T);b.fill()
 // Expressive dark eye with sparkle catchlight.
 b.fillStyle='#1f100b';b.beginPath();b.ellipse(81,109,4.3,3.6,-.12,0,T);b.fill()
 b.fillStyle='#ffffff';b.beginPath();b.arc(79.6,107.6,1.45,0,T);b.fill()
 // Near ear with warm inner ear.
 b.fillStyle='#9b5a2e';b.beginPath()
 b.moveTo(100,101);b.quadraticCurveTo(116,86,129,85);b.quadraticCurveTo(123,101,106,107);b.closePath();b.fill()
 b.fillStyle='#e2b89a';b.beginPath()
 b.moveTo(104,101);b.quadraticCurveTo(115,91,124,89);b.quadraticCurveTo(119,99,108,104);b.closePath();b.fill()
 // Near antler (hero foreground antler catching golden tree glow).
 antler(93,97,1,'#b5824f','#ffebb8aa')
 // Subtle warm golden rim glow along the tree-facing chest & muzzle.
 b.strokeStyle='#ffe29c55';b.lineWidth=2.2;b.beginPath()
 b.moveTo(52,112);b.quadraticCurveTo(72,98,95,95);b.stroke()
 return cv
}
function paintFawn(){
 const cv=document.createElement('canvas');cv.width=280;cv.height=250
 const b=cv.getContext('2d')
 b.lineCap='round';b.lineJoin='round'
 const fur=(x0,y0,x1,y1,c0,c1,c2)=>{
  const gr=b.createLinearGradient(x0,y0,x1,y1)
  gr.addColorStop(0,c0);gr.addColorStop(.52,c1);gr.addColorStop(1,c2);return gr
 }
 // Soft ground shadow.
 b.save();b.translate(132,223);b.scale(1,.18)
 const sh=b.createRadialGradient(0,0,8,0,0,88)
 sh.addColorStop(0,'#1c0c0888');sh.addColorStop(.68,'#1c0c0834');sh.addColorStop(1,'#1c0c0800')
 b.fillStyle=sh;b.beginPath();b.arc(0,0,88,0,T);b.fill();b.restore()

 // Delicate young doe antlers (facing right).
 function smallAntler(ox,oy,col,rim){
  b.save();b.translate(ox,oy)
  const strokes=[
   [[0,0, -4,-20, -14,-36, -3,-54],3.6],
   [[-2,-16, 12,-24, 20,-30, 26,-35],2.4],
   [[-8,-32, -18,-42, -22,-48, -24,-52],2.1],
   [[-7,-42, 4,-48, 10,-52, 14,-55],1.9]
  ]
  for(const [p,w] of strokes){
   b.beginPath();b.moveTo(p[0],p[1]);b.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7])
   b.strokeStyle='#2c180b66';b.lineWidth=w+2.1;b.stroke()
   b.strokeStyle=col;b.lineWidth=w;b.stroke()
   if(rim){b.strokeStyle=rim;b.lineWidth=w*.38;b.stroke()}
  }
  b.restore()
 }
 smallAntler(172,92,'#7c5432','#c4966455')
 // Far ear.
 b.fillStyle='#6c3d22';b.beginPath()
 b.moveTo(169,95);b.quadraticCurveTo(156,79,145,76);b.quadraticCurveTo(150,91,164,100);b.closePath();b.fill()

 // Fluffy little white tail on left rump.
 b.fillStyle='#f6e6cc';b.beginPath()
 b.moveTo(54,174);b.quadraticCurveTo(36,162,34,172);b.quadraticCurveTo(39,186,56,188);b.closePath();b.fill()

 // Resting curled torso + rising graceful neck.
 b.fillStyle=fur(182,112,62,226,'#d89757','#9f5e2f','#5f3218')
 b.beginPath()
 b.moveTo(180,118)
 b.bezierCurveTo(162,108, 154,132, 142,156)
 b.bezierCurveTo(116,154, 80,156, 62,168)
 b.bezierCurveTo(44,182, 46,214, 74,220)
 b.bezierCurveTo(106,224, 152,224, 178,216)
 b.bezierCurveTo(192,208, 190,180, 182,158)
 b.bezierCurveTo(182,140, 188,126, 180,118)
 b.closePath();b.fill()

 // Soft fawn spots along the warm back.
 b.fillStyle='#f4dec068'
 for(const [sx,sy,sr] of [[84,174,4.2],[98,168,3.6],[112,174,4],[126,169,3.2],[74,184,3.4],[104,182,3]]){
  b.beginPath();b.ellipse(sx,sy,sr*1.2,sr,.1,0,T);b.fill()
 }
 // Tucked folded hind leg & cozy tucked front leg in the snow.
 b.fillStyle=fur(70,182,130,224,'#b56f39','#834822','#542c14')
 b.beginPath()
 b.moveTo(64,188);b.bezierCurveTo(86,182, 114,196, 128,212)
 b.quadraticCurveTo(126,223, 108,223);b.quadraticCurveTo(78,222, 62,212);b.closePath();b.fill()
 b.fillStyle='#24130c';b.beginPath();b.ellipse(128,217,6.5,4.2,.15,0,T);b.fill()
 b.fillStyle=fur(164,194,206,224,'#c78146','#925329','#5c3016')
 b.beginPath()
 b.moveTo(162,196);b.quadraticCurveTo(194,200, 206,213);b.quadraticCurveTo(205,223, 186,223)
 b.quadraticCurveTo(168,223, 156,215);b.closePath();b.fill()
 b.fillStyle='#24130c';b.beginPath();b.ellipse(204,217,6,4,-.1,0,T);b.fill()

 // Fluffy cream chest ruff.
 b.fillStyle=fur(186,128,150,206,'#fff4e0','#ebd3b0','#c49a6c')
 b.beginPath()
 b.moveTo(182,130);b.bezierCurveTo(194,148, 194,174, 184,196)
 b.quadraticCurveTo(170,206, 158,196);b.bezierCurveTo(156,174, 166,146, 176,128);b.closePath();b.fill()

 // Festive red collar & golden bell.
 b.fillStyle='#b8152d';b.beginPath()
 b.moveTo(152,140);b.quadraticCurveTo(170,145, 188,136);b.lineTo(189,145);b.quadraticCurveTo(170,155, 150,149);b.closePath();b.fill()
 b.fillStyle='#d11c36';b.beginPath()
 b.moveTo(177,145);b.quadraticCurveTo(188,162, 194,174);b.lineTo(184,176);b.quadraticCurveTo(178,163, 171,148);b.closePath();b.fill()
 const bell=b.createRadialGradient(183,147,1,185,150,6.5)
 bell.addColorStop(0,'#fffad2');bell.addColorStop(.45,'#f7c044');bell.addColorStop(1,'#8c4f0a')
 b.fillStyle=bell;b.beginPath();b.arc(185,150,5.8,0,T);b.fill()

 // Sweet head facing right (gently looking up toward the tree & buck).
 b.fillStyle=fur(226,94,166,126,'#de9d5e','#a86434','#6e3a1c')
 b.beginPath()
 b.moveTo(168,96)
 b.bezierCurveTo(178,86, 192,90, 202,97)
 b.bezierCurveTo(214,101, 224,105, 226,111)
 b.bezierCurveTo(226,118, 218,122, 208,122)
 b.bezierCurveTo(194,122, 181,125, 172,120)
 b.bezierCurveTo(162,114, 162,103, 168,96)
 b.closePath();b.fill()
 b.fillStyle='#f0d9b8cc';b.beginPath();b.ellipse(216,116,9,5.5,.15,0,T);b.fill()
 // Cute glossy dark-berry button nose.
 b.fillStyle='#5c2024';b.beginPath();b.ellipse(223,110,4.6,3.7,.2,0,T);b.fill()
 b.fillStyle='#ffffffcc';b.beginPath();b.arc(224.2,108.8,1.2,0,T);b.fill()
 // Big sweet eye.
 b.fillStyle='#1f100b';b.beginPath();b.ellipse(193,104,4,3.5,.1,0,T);b.fill()
 b.fillStyle='#ffffff';b.beginPath();b.arc(194.2,102.7,1.4,0,T);b.fill()
 // Near ear.
 b.fillStyle='#9b5a2e';b.beginPath()
 b.moveTo(174,97);b.quadraticCurveTo(159,83,146,83);b.quadraticCurveTo(152,98,169,103);b.closePath();b.fill()
 b.fillStyle='#e2b89a';b.beginPath()
 b.moveTo(170,97);b.quadraticCurveTo(159,88,151,87);b.quadraticCurveTo(156,96,166,100);b.closePath();b.fill()
 smallAntler(181,93,'#ba8753','#ffebb8aa')
 return cv
}
const buckSprite=paintBuck(),fawnSprite=paintFawn()
function drawReindeer(t,f){
 if(f>=1)return
 const g=ctx,U=Math.min(H,w),B=Y+H
 g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1-f
 // Cozy resting doe/fawn on the left of the glowing tree trunk.
 const fh=U*.172,fw=fh*(280/250),fx=X-U*.16,fy=B+U*.018
 const breathe1=1+.008*sin(t*1.65)
 g.save();g.translate(fx,fy);g.scale(1,breathe1)
 g.drawImage(fawnSprite,-fw/2,-fh*.89,fw,fh)
 g.restore()
 // Standing noble reindeer buck on the right of the tree trunk.
 const bh=U*.258,bw=bh*(320/360),bx=X+U*.158,by=B+U*.026
 const breathe2=1+.007*sin(t*1.45+1.2)
 g.save();g.translate(bx,by);g.scale(1,breathe2)
 g.drawImage(buckSprite,-bw/2,-bh*.92,bw,bh)
 g.restore()
 // Subtle warm shimmer on the bells & reindeer nose from the tree lights.
 g.globalCompositeOperation='lighter'
 const gl=.65+.35*sin(t*2.4)
 light(g,bx-bw*.21,by-bh*.48,U*.02*gl,'#ffd77a66')
 light(g,bx-bw*.35,by-bh*.6,U*.018*gl,'#ff667048')
 light(g,fx+fw*.16,fy-fh*.29,U*.016*gl,'#ffd77a58')
 g.restore()
}

// Theatrical crimson velvet curtain intro, spiraling comet awakening, and grand golden-ruby willow fireworks.
function spawnFirework(fx,fy,big){
 const n=big?210:64
 const cols=big?['#fff8d6','#ffd764','#ffaa2b','#ff3e5a','#ff758c','#ffe69e','#ffbe42']:['#ffda70','#ff4862','#ff9eb0','#fff3c8','#ff9d3b']
 const scale=Math.min(w,h)/760
 for(let i=0;i<n;i++){
  const layer=big?(i%3):0
  const a=(i/n)*T+(R()-.5)*.18
  const baseSpd=big?(layer===0?.14+R()*.2:layer===1?.26+R()*.32:.38+R()*.38):(.1+R()*.22)
  const spd=baseSpd*scale
  fireworks.push({
   x:fx,y:fy,vx:cos(a)*spd,vy:sin(a)*spd-(big?.075:.025)*scale,
   drag:big?(layer===0?.982:.986):.983,grav:big?.00019:.00015,
   life:0,max:big?(layer===0?1400+R()*750:2100+R()*1300):(1100+R()*800),
   r:big?(layer===0?1.8+R()*1.8:2+R()*2.4):(1.2+R()*1.5),
   col:cols[i%cols.length],big,hero:big&&i%11===0,hist:[[fx,fy]]
  })
 }
}
function stepFireworks(dt){
 for(let i=fireworks.length-1;i>=0;i--){
  const p=fireworks[i]
  const drag=Math.pow(p.drag,dt/16)
  p.vx*=drag;p.vy=p.vy*drag+p.grav*dt
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.life+=dt
  p.hist.push([p.x,p.y])
  if(p.hist.length>(p.big?12:7))p.hist.shift()
  if(p.life>=p.max)fireworks.splice(i,1)
 }
}
function drawFireworks(front){
 const g=ctx
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round'
 for(let i=0;i<fireworks.length;i++){
  const p=fireworks[i]
  if(Boolean(p.big)!==front)continue
  const al=1-p.life/p.max
  const tw=.68+.32*sin(p.life*.024+i)
  const vis=al*tw
  const pts=p.hist
  if(pts.length>1){
   const head=pts[pts.length-1],tail=pts[0]
   const gr=g.createLinearGradient(tail[0],tail[1],head[0],head[1])
   gr.addColorStop(0,p.col+'00')
   gr.addColorStop(.55,p.col+Math.round(vis*165).toString(16).padStart(2,'0'))
   gr.addColorStop(1,'#fff9dc'+Math.round(vis*245).toString(16).padStart(2,'0'))
   g.globalAlpha=1
   g.strokeStyle=gr;g.lineWidth=Math.max(.7,p.r*(.45+.75*al))
   g.beginPath();g.moveTo(pts[0][0],pts[0][1])
   for(let j=1;j<pts.length;j++)g.lineTo(pts[j][0],pts[j][1])
   g.stroke()
  }
  g.globalAlpha=vis*.95
  if(p.hero&&al>.22)light(g,p.x,p.y,p.r*4.5,p.col+'88')
  g.fillStyle='#fffbe8';g.beginPath();g.arc(p.x,p.y,p.r*(.55+.35*al),0,T);g.fill()
  if(p.hero&&al>.35)sparkle(g,p.x,p.y,p.r*2.4*al,'#fff4c2')
 }
 g.restore()
}
function drawSparkList(list,dt){
 const g=ctx
 g.save();g.globalCompositeOperation='lighter'
 for(let i=list.length-1;i>=0;i--){
  const p=list[i]
  p.life+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*.00004
  if(p.life>=p.max){list.splice(i,1);continue}
  const al=1-p.life/p.max
  g.globalAlpha=al*.95
  if(p.star)drawStar5(g,p.x,p.y,p.r*al,p.life*.004+i,p.col)
  else{g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.r*al,0,T);g.fill()}
 }
 g.restore()
}
function drawRedCurtains(t,dt){
 const openP=curtainOpen?clamp((showT-.42)/1.38):0
 const oe=openP*openP*(3-2*openP)
 if(oe>=.999)return
 const g=ctx
 const pleats=w<540?6:10
 // Draw left (-1) and right (+1) plush pleated royal crimson velvet curtains with curved stage-arch drape.
 for(const side of [-1,1]){
  const topX=X+side*(w*.62)*Math.pow(oe,1.35)
  const midX=X+side*(w*.82)*Math.pow(oe,.78)
  const botX=X+side*(w*.74)*Math.pow(oe,.88)
  const edgeX=side<0?0:w
  g.save()
  g.beginPath()
  g.moveTo(edgeX,0);g.lineTo(topX,0)
  g.quadraticCurveTo(midX,h*.5,botX,h)
  g.lineTo(edgeX,h);g.closePath()
  g.clip()
  // Base deep ruby velvet fill.
  const baseGrad=g.createLinearGradient(0,0,0,h)
  baseGrad.addColorStop(0,'#260208');baseGrad.addColorStop(.45,'#5e0717');baseGrad.addColorStop(1,'#180105')
  g.fillStyle=baseGrad;g.fillRect(0,0,w,h)
  // Soft vertical velvet folds compressing gently as the curtains pull open.
  const visibleW=side<0?Math.max(12,Math.max(topX,midX,botX)):Math.max(12,w-Math.min(topX,midX,botX))
  const span=visibleW+w*.04
  const pw=span/pleats
  for(let k=0;k<pleats+2;k++){
   const fx=side<0?edgeX+k*pw:edgeX-(k+1)*pw
   const sway=sin(t*.7+k*1.1)*2*(1-oe)
   const pg=g.createLinearGradient(fx+sway,0,fx+pw+sway,0)
   pg.addColorStop(0,'#190105e6')
   pg.addColorStop(.26,'#680919cc')
   pg.addColorStop(.5,'#bd1632cc')
   pg.addColorStop(.74,'#680919cc')
   pg.addColorStop(1,'#150104e6')
   g.fillStyle=pg;g.fillRect(fx-4,0,pw+8,h)
  }
  // Dramatic center spotlight glow & dark outer theater vignette across the crimson drapes.
  const sideVig=g.createLinearGradient(edgeX,0,X,0)
  sideVig.addColorStop(0,'#0b0003cc');sideVig.addColorStop(.55,'#26030a38');sideVig.addColorStop(1,'#ff4b6618')
  g.fillStyle=sideVig;g.fillRect(0,0,w,h)
  const vig=g.createLinearGradient(0,0,0,h)
  vig.addColorStop(0,'#00000066');vig.addColorStop(.38,'#ff8c6614');vig.addColorStop(.75,'#00000028');vig.addColorStop(1,'#00000090')
  g.fillStyle=vig;g.fillRect(0,0,w,h)
  g.restore()
  // Shimmering crimson-gold highlight trim along the curved parting inner edge once curtains begin to part.
  if(oe>.004){
   g.save();g.globalCompositeOperation='lighter';g.globalAlpha=clamp(oe*8)*.75*(1-oe*.45)
   g.strokeStyle='#ffcf84';g.lineWidth=2.2
   g.beginPath();g.moveTo(topX,0);g.quadraticCurveTo(midX,h*.5,botX,h);g.stroke()
   g.strokeStyle='#ff3d5c55';g.lineWidth=6.5
   g.beginPath();g.moveTo(topX,0);g.quadraticCurveTo(midX,h*.5,botX,h);g.stroke()
   g.restore()
  }
 }
 // Floating warm golden & rose dust motes across the velvet curtains.
 g.save();g.globalCompositeOperation='lighter'
 for(const d of curtainDust){
  d.y=(d.y+dt*d.vy+h)%h
  g.globalAlpha=(.24+.48*(.5+.5*sin(t*1.9+d.ph)))*(1-oe)
  g.fillStyle=d.col;g.beginPath();g.arc(d.x+sin(t+d.ph)*8,d.y,d.r,0,T);g.fill()
 }
 // Center glowing seam & rotating golden star seal (flares intensely on click, then vanishes cleanly as curtains part!).
 const sealFade=curtainOpen?clamp(1-(showT-.22)/.32):1
 if(sealFade>.01){
  const cy=h*.44,ringR=Math.min(w,h)*.064
  const flare=curtainOpen?sin(PI*clamp(showT/.52)):0
  const pulse=.88+.12*sin(t*2.6)
  // Refined luminous vertical seam beam peaking gracefully around the star and fading softly above the text prompt.
  const seamW=1.8+flare*15
  const sg=g.createLinearGradient(0,h*.06,0,h*.67)
  sg.addColorStop(0,'#ffe29c00');sg.addColorStop(.32,'#ffcf7866');sg.addColorStop(.58,'#ffffffeb')
  sg.addColorStop(.82,'#ffcf7855');sg.addColorStop(1,'#ffe29c00')
  g.globalAlpha=sealFade*.85;g.fillStyle=sg;g.fillRect(X-seamW*.5,h*.06,seamW,h*.61)
  // Delicate subtle seam shadow line down the rest of the curtain meet.
  g.globalAlpha=sealFade*.22;g.fillStyle='#ffcf7855';g.fillRect(X-.5,0,1,h)
  // Delicate rotating filigree golden ring around the center star seal.
  g.save();g.translate(X,cy);g.rotate(t*.42)
  g.globalAlpha=sealFade*(.78-.4*flare)
  g.strokeStyle='#ffdf94';g.lineWidth=1.5
  g.setLineDash([5,6]);g.beginPath();g.arc(0,0,ringR*(1+flare*.7),0,T);g.stroke()
  g.setLineDash([])
  g.strokeStyle='#ff7c9466';g.lineWidth=1
  g.beginPath();g.arc(0,0,ringR*1.22*(1+flare*.5),0,T);g.stroke()
  for(let k=0;k<4;k++){
   const a=k*PI/2
   drawStar5(g,cos(a)*ringR,sin(a)*ringR,3.6,t,'#fff0be')
  }
  g.restore()
  // Radiant golden-white center star seal + ignition burst halo!
  g.globalAlpha=sealFade
  light(g,X,cy,ringR*(1.8+flare*3.5),'#ff4d6860')
  light(g,X,cy,ringR*(1.15+flare*2.7),'#ffe184aa')
  sparkle(g,X,cy,ringR*(.54*pulse+flare*1.45),'#fff8dc')
 }
 g.restore()
}
const photoPins=[
 [.27,1.15],[.40,2.34],[.55,1.55],
 [.69,.44],[.75,2.68],[.49,5.95]
]
let last=0,elapsed=0
function frame(ms){
 requestAnimationFrame(frame)
 if(document.querySelector("dialog[open]")){last=ms;return}
 let dt=Math.min(100,ms-last);last=ms;elapsed+=dt
 if(curtainOpen&&showT<30)showT+=dt*.001
 u=Math.min(1,Math.max(0,u+dt*(spread?1:-1)/1150))
 m=Math.min(1,Math.max(0,m+dt*(burst?1/2150:-1/1550)))
 let f=u*u*(3-2*u),bf=clamp(m*2.85),tf=Math.max(f,bf),t=elapsed*.001,g=ctx,B=Y+H
 // Reveal choreography timeline matching the reference video (in royal red & gold tone):
 // 0..0.65s: star seal flash; 0.42..1.80s: curved crimson curtains part;
 // 1.55..5.05s: blazing comet spirals upward awakening the tree;
 // 5.05..6.8s: summit star ignites + massive golden-crimson firework cascade!
 const climbRaw=curtainOpen?clamp((showT-1.55)/3.5):0
 const climbP=climbRaw*(2-climbRaw)*.35+climbRaw*.65
 const fullyLit=curtainOpen&&showT>=5.2
 const cometV=curtainOpen?(showT<1.55?1:1-climbP):1
 const wakeY=fullyLit?-1:(curtainOpen?(showT<1.55?1.15:.017+cometV*.908):1.15)
 const pineAwake=fullyLit?1:(.2+.8*clamp((showT-1.55)/3.6))
 const baseAwake=fullyLit?1:(.22+.78*clamp((showT-1.55)/1.1))
 // Trigger the grand golden-crimson summit firework explosion right when the comet strikes the star!
 if(curtainOpen&&showT>=5.02&&!summitFired){
  summitFired=true
  spawnFirework(X,Y-H*.046,true)
  setTimeout(()=>{if(curtainOpen)spawnFirework(X-w*.22,h*.22,false)},380)
  setTimeout(()=>{if(curtainOpen)spawnFirework(X+w*.24,h*.2,false)},720)
 }
 // Reveal header + trigger typewriter right after summit firework burst!
 if(curtainOpen&&showT>=5.55&&!headerRevealed){
  headerRevealed=true
  document.body.classList.remove('curtain-closed')
  if(typeof startTypewriter==='function')startTypewriter()
 }
 // Occasional soft celebration fireworks in the distant sky after the grand reveal.
 if(fullyLit&&m<.1&&fireworks.length<45&&R()<dt*.00024){
  const side=R()>.5?1:-1
  spawnFirework(X+side*w*(.22+R()*.2),h*(.14+R()*.24),false)
 }
 g.drawImage(bg,0,0)
 drawGalaxyLive(t,dt)
 stepFireworks(dt)
 drawFireworks(false)
 if(showT>5.6)drawSantaSleigh(t-5.6,dt)
 g.globalCompositeOperation='lighter'
 g.globalAlpha=(1-tf)*baseAwake
 g.globalCompositeOperation='source-over';light(g,X,B,H*.57,'#ffa34377',.16)
 for(let i=0;i<470;i++){let a=i*2.4,r=(.11+(i%47)/100)*H;g.fillStyle='#ffe8b790';g.fillRect(X+cos(a)*r,B+sin(a)*r*.21,1.4,1.4)}
 g.globalAlpha=1
 drawSilk(t,tf,false,fullyLit?0:cometV)
 drawPine(t,tf,pineAwake)
 // Smooth cosmic dimming veil + golden glow behind "MERRY CHRISTMAS" for crisp legibility over the Milky Way.
 if(m>0){
  const dim=clamp((m-.18)/.55)
  if(dim>.01){
   g.save();g.globalCompositeOperation='source-over'
   g.fillStyle='rgba(3,5,14,'+(dim*.58).toFixed(3)+')'
   g.fillRect(0,0,w,h)
   // Deep cosmic contrast pocket centered behind MERRY CHRISTMAS so every letter pops cleanly.
   g.translate(X,h*.47);g.scale(1,.46)
   const pr=Math.max(textSpan*.72,260)
   const pocket=g.createRadialGradient(0,0,pr*.15,0,0,pr)
   pocket.addColorStop(0,'rgba(3,5,14,'+(dim*.86).toFixed(3)+')')
   pocket.addColorStop(.68,'rgba(4,7,18,'+(dim*.54).toFixed(3)+')')
   pocket.addColorStop(1,'rgba(4,7,18,0)')
   g.fillStyle=pocket;g.beginPath();g.arc(0,0,pr,0,T);g.fill()
   g.restore()
  }
  g.save();g.globalCompositeOperation='lighter'
  const flash=sin(PI*clamp(m*2.1))
  if(flash>.01){
   light(g,X,Y+H*.48,H*(.35+.45*m),'#ffdf8c'+Math.round(flash*92).toString(16).padStart(2,'0'))
   g.strokeStyle='#ffe7a6'+Math.round(flash*85).toString(16).padStart(2,'0')
   g.lineWidth=2;g.beginPath();g.arc(X,Y+H*.48,H*(.08+.68*clamp(m*1.8)),0,T);g.stroke()
  }
  const aura=clamp((m-.36)/.64)
  if(aura>.01){
   g.globalAlpha=aura*.52
   light(g,X,h*.47,Math.max(textSpan*.62,210),'#ff9d1c2e',.32)
  }
  g.restore()
 }
 const mobileScale=w<540?1.24:1.72
 for(let i=0;i<points.length;i++){
  let [a,r,y,k,s,dx,dy,b]=points[i];a+=spin+t*.085
  let z=sin(a)
  let x=X+cos(a)*r*H*(1-f)+dx*w*.61*f
  let py=Y+H*(y+z*r*.135)*(1-f)+f*(H*.49+dy*h+sin(t+b*33)*20)
  let size=s*Math.min(1.5,H/360+.32)*(1-.35*f)
  let alpha=(.66+.34*sin(t*2.2+b*70))*(.68+.32*z)*(.88-.48*f)
  let col=palette[k]
  // Progressive bottom-to-top illumination wave as the spiraling comet awakens the sleeping tree!
  if(!fullyLit){
   const dist=y-wakeY
   const awake=clamp((dist+.06)/.12)
   const surge=dist>-.05&&dist<.07?(1-Math.abs(dist)/.07)*.65:0
   alpha=alpha*(.18+.82*awake)+surge
   size*=1+surge*.6
  }
  if(m>0&&textTargets.length){
   const tg=textTargets[i]
   const q=clamp((m-tg.delay)/(1-tg.delay)),e=q*q*(3-2*q)
   const boom=sin(PI*e),swirl=tg.ang+e*1.45
   const bx=cos(swirl)*tg.burstR*boom,by=sin(swirl)*tg.burstR*.72*boom
   const drift=e*(tg.isText?.55:14)
   x=x*(1-e)+tg.tx*e+bx+sin(t*1.9+b*40)*drift
   py=py*(1-e)+tg.ty*e+by+cos(t*1.6+b*35)*drift
   const textSize=(tg.isText?(.95+b*b*1.05)*mobileScale:(.8+b*1.2))+boom*1.15
   size=size*(1-e)+textSize*e
   const twinkle=.82+.18*sin(t*3.1+b*60)
   const textAlpha=tg.isText?.98*twinkle:(.22+.28*sin(t*1.7+b*45)**2)
   alpha=alpha*(1-e)+textAlpha*e+boom*.22
   if(e>.22)col=tg.col
   g.globalCompositeOperation=tg.isText&&e>.45?'source-over':'lighter'
   g.globalAlpha=clamp(alpha)
   g.fillStyle=col;g.fillRect(x-size*.5,py-size*.5,size,size)
   if((boom>.28&&i%97===0)||(e>.72&&tg.isText&&i%139===0)){
    g.globalCompositeOperation='lighter'
    sparkle(g,x,py,(tg.isText?2.6:3.1)+size*1.65,'#fff4c2')
   }
  }else{
   g.globalCompositeOperation='lighter'
   g.globalAlpha=clamp(alpha)
   g.fillStyle=col;g.fillRect(x-size*.5,py-size*.5,size,size)
   if(i%131===0&&(fullyLit||y>=wakeY))sparkle(g,x,py,2.8+size*1.9,col)
  }
 }
 g.globalAlpha=1;g.globalCompositeOperation='source-over'
 drawSilk(t,tf,true,fullyLit?0:cometV)
 drawBulbs(t,tf,wakeY)
 drawTreeDecor(t,tf,wakeY)
 drawPresents(Math.max(tf,1-baseAwake))
 drawReindeer(t,Math.max(tf,1-baseAwake))
 // Blazing ascending magic comet tracing the ribbon right up into the summit star!
 topY=Y-H*.046
 if(curtainOpen&&showT>=1.55&&showT<=5.12){
  let [cx,cy]=coil(cometV,t)
  if(cometV<.06){const blend=1-cometV/.06;cx=cx*(1-blend)+X*blend;cy=cy*(1-blend)+topY*blend}
  g.save();g.globalCompositeOperation='lighter'
  light(g,cx,cy,H*.11,'#ff405c77')
  light(g,cx,cy,H*.075,'#ffde84cc')
  sparkle(g,cx,cy,H*.038,'#ffffff')
  g.restore()
  for(let k=0;k<7;k++){
   cometSparks.push({
    x:cx+(R()-.5)*10,y:cy+(R()-.5)*10,
    vx:(R()-.5)*.08,vy:.01+R()*.06,
    r:1.4+R()*2.8,life:0,max:480+R()*520,
    col:['#fff5c8','#ffd258','#ff4862','#ff94a8'][k%4],star:k%3===0
   })
  }
 }
 drawSparkList(cometSparks,dt)
 if(bf<1){
  const starDim=fullyLit?1:(.22+.78*clamp((showT-4.88)/.34))
  const summitFlash=curtainOpen&&showT>=5.0&&showT<=5.9?sin(PI*clamp((showT-5.0)/.9)):0
  g.save();g.globalAlpha=(1-bf)*starDim
  if(summitFlash>.01){
   const ringP=clamp((showT-5.0)/.85)
   g.globalCompositeOperation='lighter'
   light(g,X,topY,H*.52*summitFlash,'#ff385888')
   light(g,X,topY,H*.38*summitFlash,'#ffdf78ee')
   sparkle(g,X,topY,H*.24*summitFlash,'#ffffff')
   g.strokeStyle='#ffe49c'+Math.round((1-ringP)*130).toString(16).padStart(2,'0')
   g.lineWidth=2.4*(1-ringP*.6)
   g.beginPath();g.arc(X,topY,H*(.05+.46*ringP),0,T);g.stroke()
   g.globalCompositeOperation='source-over'
  }
  drawStar(X,topY,H*.066*(1-bf*.35)*(1+summitFlash*.28),t);g.restore()
 }
 // Foreground grand summit firework cascade radiating right from the ignited star!
 drawFireworks(true)
 const starEl=$('#star')
 starEl.hidden=bf>=.95||!fullyLit
 if(!starEl.hidden)place(starEl,X,topY,Math.max(44,H*.155))
 for(let p of snow){
 p[1]=(p[1]+dt*.018*p[2])%h;g.fillStyle='#ffe8ee99';g.beginPath();g.arc(p[0]+12*sin(t+p[0]),p[1],p[2],0,T);g.fill()
 }
 drawFlakes(t,dt)
 const uiVis=fullyLit?clamp((showT-5.15)/.75):0
 framed.forEach((el,i)=>{
  // Hang each photo directly on the conical tree surface like the ornaments.
  const [py,a0]=photoPins[i],S=H*(1-tf)
  const a=a0+spin+t*.085,z=sin(a)
  const vis=clamp((z+.14)*7)*(1-tf)*uiVis
  el.hidden=vis<=.01
  if(el.hidden)return
  const r=(.042+.336*py)*S
  const dx=cos(a)*r,dy=Y+H*.49*tf+S*(py+.03*z*py)
  const size=Math.min(w*.112,Math.max(34,S*(.084+.015*z)))
  place(el,X+dx,dy,size)
  el.style.clipPath='none'
  el.style.opacity=vis*(.84+.16*z)
  el.style.zIndex=z>.4?'3':'2'
  el.style.rotate=(2.4*sin(t*1.15+i*1.7))+'deg'
 })
 buttons.forEach((el,i)=>{
 const [x,depth,width,angle]=parcels[i],unit=Math.min(H,w*.98)
 const gVis=(1-clamp(m*3.1))*baseAwake*(curtainOpen?clamp((showT-.6)/.9):0)
 el.hidden=gVis<=.01
 if(el.hidden)return
 el.style.opacity=gVis
 el.style.pointerEvents=fullyLit&&gVis>=.5?'':'none'
 el.style.zIndex=i%2?'2':'1'
 el.style.rotate=angle*(1-f)+'deg'
 let narrow=w<h*.9,tx=narrow?(i%2?1:-1)*w*.218:((i%3)-1)*Math.min(w*.28,H*.79)
 let ty=narrow?[.19,.51,.83][i>>1]:i<3?.32:.79
 place(el,X+x*unit*(1-f)+tx*f,(Y+H+depth*unit)*(1-f)+(Y+H*ty)*f,unit*width*(1-f)+Math.min(H*.28,w*.34)*f)
 })
 trail=trail.filter(p=>ms-p[2]<420)
 for(let [x,y,time] of trail){g.globalAlpha=clamp(1-(ms-time)/420);light(g,x,y,23*g.globalAlpha,'#ffd4a8')}
 g.globalAlpha=1
 // Draw the plush red velvet theater curtains & star-seal burst sparks on top during intro & parting!
 drawRedCurtains(t,dt)
 drawSparkList(sealSparks,dt)
}

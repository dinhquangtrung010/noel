// The four walls, inside floor and removable lid share a perspective camera.
function box(i,id){
 const tones=['#b8112c','#b41b34','#08715c','#a70c2f','#b00821','#006144']
 const metallic=i===1||i===4?['#435473','#adcbf3','#ffffff','#709cce']:['#81400b','#eca23c','#fff3ac','#bc7019']
 const gradient=metallic.map((c,j)=>'<stop offset="'+[0,.33,.56,1][j]+'" stop-color="'+c+'"/>').join('')
 const faces=['front','right','back','left'].map(dir=>'<div class="wall '+dir+'"><i></i></div>').join('')
 const bow=`<svg viewBox="0 0 160 65" class="bow">
 <defs><linearGradient id="${id}r" x2="0.2" y2="1">${gradient}</linearGradient><linearGradient id="${id}k">${gradient}</linearGradient></defs>
 <g fill="url(#${id}r)">
 ${[0,1].map(right=>`<g transform="${right?'translate(160) scale(-1 1)':''}">
 <path d="M82 43 Q62 37 25 56 L40 57 35 64 Q55 51 82 49Z"/>
 <path fill="${metallic[0]}" d="M80 47C22 57 3 37 14 16Q36 -12 80 47Z"/>
 <path d="M81 48C42 29 16 20 14 30Q9 7 31 5C48 2 71 24 81 48Z"/>
 <path d="M80 46C44 45 15 39 14 22Q5 51 80 51Z"/>
 <path fill="none" stroke="${metallic[2]}" stroke-width=".8" d="M15 17 Q35 -12 75 39"/>
 </g>`).join('')}
 <rect x="69" y="33" width="22" height="20" rx="6" fill="url(#${id}k)"/></g></svg>`
 return `<div class="parcel" style="--paper:${tones[i]};--satin:linear-gradient(90deg,${metallic.join(',')},${metallic[1]})">
 <div class="cube"><div class="case">${faces}<div class="floor"></div></div>
 <div class="lid">${faces}<div class="top"><i></i></div>${bow}</div></div></div>`
}

// Small winter postcards for empty photo slots.
function postcard(i){
 const sky=['#24265a','#532342','#051b4e','#193d59','#453465','#073644'][i]
 const dusk=['#fdaf99','#ff985e','#489abb','#74c4cf','#ffbea4','#70cfbf'][i]
 const moon=90+i*48
 let seed=i+451
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function pine(x,y,h){
  return `<g transform="translate(${x} ${y}) scale(${h/100})"><path fill="#0a2539" d="M0 -100L-16 -60H-10L-25 -32H-17L-34 0H34L17 -32H25L10 -60H16Z"/><path fill="#c9e9ff" d="M0 -100L-15 -62L0 -75L15 -62Z M-9 -58L-22 -37L0 -47L20 -38L10 -56L0 -60Z M-17 -30L-31 -5L0 -20L28 -7L17 -31L0 -37Z"/></g>`
 }
 const x=140+rand()*155
 const pic=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 288">
 <defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".8" stop-color="${dusk}"/></linearGradient><radialGradient id="l"><stop stop-color="#fff3b5"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></radialGradient></defs>
 <path fill="url(#s)" d="M0 0H480V288H0Z"/><circle cx="${moon}" cy="71" r="70" fill="url(#l)"/><circle cx="${moon}" cy="71" r="26" fill="#fff3ce"/>
 <path fill="#39466c" d="M0 135L90 85L170 158L248 111L290 143L405 70L480 129V255H0Z"/><path fill="#e0e7fa" d="M38 114L90 85L125 117L90 100L75 112L78 102ZM330 118L405 70L465 118L407 90L389 106L388 96Z"/>
 ${Array.from({length:38},()=>pine(rand()*480,224,32+rand()*66)).join('')}
 <path fill="#c2daee" d="M0 188Q150 227 480 184V288H0Z"/>
 <g transform="translate(${x} 151)"><path fill="#743639" d="M-56 22L0 -23L56 22V73H-56Z"/><path fill="#481e2a" d="M24 -12V-34H37V-3M-70 21L0 -39L70 21V32L0 -24L-70 32Z"/><path stroke="#fff" stroke-width="10" fill="none" d="M-70 21L0 -39L70 21"/><path fill="#ffd684" d="M-42 32H-20V55H-42ZM20 32H42V55H20ZM-10 30H10V73H-10Z"/>
 ${[-31,0,31].map(n=>`<circle cx="${n}" cy="44" r="31" fill="url(#l)"/>`).join('')}</g>
 <path fill="#eff9ff" d="M0 222Q158 198 480 238V288H0Z"/>
 ${pine(43,259,160)}${pine(416,264,127)}${pine(469,277,185)}
 ${Array.from({length:140},()=>`<circle cx="${rand()*480}" cy="${rand()*264}" r="${.4+rand()*1.8}" fill="white" opacity=".74"/>`).join('')}</svg>`
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(pic)
}

const modal=$('dialog'),body=$('article'),next=$('#next'),statusLine=$('#status')
document.title=cfg.pageTitle
const colors=['#ce173e','#2055d9','#008875','#b52247','#1945c5','#087e99']
let current=-1,noticeId
function notice(msg){clearTimeout(noticeId);statusLine.textContent=msg;noticeId=setTimeout(()=>statusLine.textContent='',4000)}
function setBurst(on){
 burst=on
 document.body.classList.toggle('bursting',on)
 if(on)notice('Chạm lại màn hình để quay về cây thông')
 else notice('')
}
// Sequential typewriter animation for "Merry Christmas" followed by the Christmas wish.
const brandEl=$('#brandText'),wishEl=$('#brandWish')
let typedStarted=false
function startTypewriter(){
 if(!brandEl||typedStarted)return
 typedStarted=true
 const full='Merry Christmas',split=6
 const rawWish=cfg.headerWish||[
  'Chúc em một mùa Giáng Sinh thật an lành.',
  'Mong nụ cười luôn rạng rỡ trên môi em.',
  'Mọi điều dịu dàng nhất sẽ tìm đến bên em.',
  'Cảm ơn em đã đến và sưởi ấm mùa đông này ✨'
 ]
 const wishLines=(Array.isArray(rawWish)?rawWish:String(rawWish).split(/\r?\n/)).map(s=>s.trim()).filter(Boolean)
 const renderTyped=n=>{
  const a=full.slice(0,Math.min(n,split)),b=n>split?full.slice(split,n):''
  brandEl.innerHTML=b?a+'<em>'+b+'</em>':a
 }
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){
  renderTyped(full.length)
  if(wishEl){
   wishEl.replaceChildren(...wishLines.map(line=>{
    const sp=document.createElement('span');sp.className='wish-line';sp.textContent=line;return sp
   }))
  }
 }else{
  let idx=0,lineIdx=0,charIdx=0,activeLine=null,lineChars=[]
  brandEl.classList.add('typing')
  function startLine(){
   if(!wishEl||lineIdx>=wishLines.length)return
   if(activeLine)activeLine.classList.remove('typing')
   activeLine=document.createElement('span')
   activeLine.className='wish-line typing'
   wishEl.append(activeLine)
   lineChars=[...wishLines[lineIdx]]
   charIdx=0
   typeWish()
  }
  function typeWish(){
   if(!activeLine)return
   charIdx++
   activeLine.textContent=lineChars.slice(0,charIdx).join('')
   if(charIdx<lineChars.length){
    const ch=lineChars[charIdx-1]
    setTimeout(typeWish,ch===','?210:42)
   }else if(lineIdx+1<wishLines.length){
    lineIdx++
    setTimeout(startLine,380)
   }else{
    const lastLine=activeLine
    setTimeout(()=>lastLine.classList.remove('typing'),2200)
   }
  }
  function typeTitle(){
   idx++
   renderTyped(idx)
   if(idx<full.length)setTimeout(typeTitle,full[idx-1]===' '?220:105)
   else{
    brandEl.classList.remove('typing')
    if(wishEl&&wishLines.length)setTimeout(startLine,260)
   }
  }
  setTimeout(typeTitle,220)
 }
}
function add(tag,text){let el=document.createElement(tag);el.textContent=text;body.append(el);return el}
const stage=document.createElement('dialog')
stage.id='unwrapping'
stage.setAttribute('aria-label','Đang mở quà')
document.body.append(stage)
let opening=null
function clearStage(){
 if(!opening)return
 opening.source.style.visibility=''
 opening=null
 stage.close()
 document.body.classList.remove('opening')
 stage.replaceChildren()
}
stage.oncancel=clearStage
// Lucky mystery prize game shuffled randomly across the 6 gift boxes at the tree base.
const defaultPrizes=[
 {type:'win',icon:'🍲',badge:'🎉 TRÚNG THƯỞNG LỚN!',title:'1 Bữa Lẩu / Nướng Thả Ga',desc:'Voucher 1 bữa lẩu hoặc nướng cực đã — em chọn quán, anh lo trọn hóa đơn nhé! 🔥🥢'},
 {type:'win',icon:'☕',badge:'✨ QUÀ NGỌT NGÀO!',title:'1 Chầu Cà Phê / Trà Sữa',desc:'Một buổi cà phê chill hoặc ly trà sữa full topping dành riêng cho em bất cứ lúc nào! 🧋💛'},
 {type:'miss',icon:'🍀',badge:'😜 SUÝT TRÚNG RỒI!',title:'Chúc May Mắn Lần Sau!',desc:'Hộp này chỉ chứa đầy tuyết rơi và một lời chúc Giáng Sinh bình an thôi nè — thử mở hộp khác nha! ❄️'},
 {type:'win',icon:'🎬',badge:'🎟️ VÉ HẸN HÒ!',title:'1 Buổi Xem Phim + Bắp Nước',desc:'Combo vé xem phim kèm bắp rang bơ và nước ngọt — em toàn quyền chọn phim nhé! 🍿❤️'},
 {type:'miss',icon:'🎄',badge:'🤭 HỤT XÍU THÔI!',title:'Chúc May Mắn Lần Sau!',desc:'Hộp này chưa trúng thưởng... nhưng vẫn gửi tặng em một cái ôm thật ấm áp đêm Noel nha! 🤗✨'},
 {type:'jackpot',icon:'👑',badge:'🌟 GIẢI ĐẶC BIỆT!',title:'1 Điều Ước Tự Chọn',desc:'Em được tự chọn 1 món quà nhỏ hoặc 1 buổi đi chơi bất kỳ — có hiệu lực trọn mùa đông này! 💝'}
]
let prizeDeck=[],openedSet=new Set()
function shufflePrizes(announce=false){
 const pool=(cfg.luckyPrizes&&cfg.luckyPrizes.length>=6?cfg.luckyPrizes:defaultPrizes).slice(0,6)
 prizeDeck=pool.slice()
 for(let i=prizeDeck.length-1;i>0;i--){
  const j=Math.floor(R()*(i+1));[prizeDeck[i],prizeDeck[j]]=[prizeDeck[j],prizeDeck[i]]
 }
 openedSet.clear()
 buttons.forEach(b=>b.classList.remove('opened'))
 if(announce)notice('🎲 Đã xáo trộn 6 hộp quà may mắn — chạm vào hộp bất kỳ ở gốc cây nhé!')
}
shufflePrizes(false)
stage.onclick=e=>{if(e.target===stage)clearStage()}
async function unwrap(i){
 if(opening)return
 const prize=prizeDeck[i]||defaultPrizes[i%defaultPrizes.length]
 openedSet.add(i)
 buttons[i].classList.add('opened')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return show(i)
 const source=buttons[i],rect=source.querySelector('.parcel').getBoundingClientRect()
 if(modal.open)modal.close()
 const token=opening={source}
 const isMiss=prize.type==='miss'
 const allOpened=openedSet.size>=buttons.length
 stage.innerHTML=box(i,'flying')+'<div class="dust"></div><section class="keepsake prize-'+prize.type+'"><span class="prize-badge"></span><div class="prize-icon"></div><h2></h2><p></p><div class="prize-foot"><span class="prize-count"></span><span class="prize-code"></span></div></section><button class="dismiss" aria-label="Đóng">×</button><div class="actions" hidden><button class="more"></button><button class="reshuffle">🎲 Xáo trộn chơi lại</button></div>'
 const card=stage.querySelector('.keepsake')
 card.querySelector('.prize-badge').textContent=prize.badge
 card.querySelector('.prize-icon').textContent=prize.icon
 card.querySelector('h2').textContent=prize.title
 card.querySelector('p').textContent=prize.desc
 card.querySelector('.prize-count').textContent='Đã mở '+openedSet.size+'/'+buttons.length+' hộp'
 card.querySelector('.prize-code').textContent=isMiss?'Thử hộp tiếp theo nhé!':'🎟️ Phiếu quà NOEL-'+(cfg.year||'2026')
 stage.querySelector('.dismiss').onclick=clearStage
 const actions=stage.querySelector('.actions')
 const more=stage.querySelector('.more'),reshuffle=stage.querySelector('.reshuffle')
 more.textContent=allOpened?'💌 Đọc thư của anh':'🎁 Chọn hộp quà khác'
 more.onclick=()=>{clearStage();if(allOpened)show(-1)}
 reshuffle.onclick=()=>{clearStage();shufflePrizes(true)}
 stage.showModal()
 document.body.classList.add('opening')
 const gift=stage.querySelector('.parcel'),lid=gift.querySelector('.lid')
 const width=gift.getBoundingClientRect().width
 const x=rect.left+rect.width/2-innerWidth/2,y=rect.top+rect.height/2-innerHeight/2
 source.style.visibility='hidden'
 const flight=gift.animate([
  {transform:'translate('+x+'px,'+y+'px) rotate('+source.style.rotate+') scale('+rect.width/width+')'},
  {transform:'translate('+x*.28+'px,'+(y*.26-32)+'px) rotate(-6deg) scale(.84)',offset:.59},
  {transform:'translate(0,0) rotate(0) scale(1)'}
 ],{duration:820,easing:'cubic-bezier(.32,.05,.21,1)',fill:'forwards'})
 await flight.finished.catch(()=>{})
 if(opening!==token)return
 const lift=lid.animate([
  {transform:'scale3d(1.055,1,1.075)'},
  {transform:'translate3d(0,-14cqw,0) rotateZ(-5deg)',offset:.46},
  {transform:'translate3d(85cqw,-58cqw,-10cqw) rotateZ(46deg) scale(.01)'}
 ],{duration:1590,delay:140,easing:'ease-in-out',fill:'forwards'})
 lift.onfinish=()=>{lid.hidden=true}
 gift.animate([{translate:'0 0',scale:1},{translate:'0 26dvh',scale:.73}],
  {delay:520,duration:1540,easing:'ease-in-out',fill:'forwards'})
 const dust=stage.querySelector('.dust')
 gift.classList.add('glowing')
 const burstPalette=isMiss?['#bfe7ff','#89d2ff','#ffffff','#d4eeff']:['#ffd447','#ff5ea8','#4de8ff','#c482ff','#4effb5','#ff5268','#fff29c']
 const dustCount=isMiss?72:142
 for(let j=0;j<dustCount;j++){
  const dot=document.createElement('i'),side=j%2?1:-1
  if(j%3===0)dot.className='grain'
  const end=side*(.48+R()*.72)*Math.min(270,w*.47)
  const sz=j%3===0?(2+R()*3):(6+R()**2*9)
  dot.style.cssText='--c:'+burstPalette[j%burstPalette.length]+';--start:'+side*R()*36+'px;--mid:'+end*.86+'px;--end:'+end+'px;--height:-'+(42+R()*34)+'dvh;--time:'+(1.65+R()*2)+'s;--wait:'+(1.05+R()*2.1)+'s;--d:'+sz+'px'
  dust.append(dot)
 }
 const reveal=card.animate([
  {opacity:0,transform:'translateY(calc(15% - 4dvh)) scale(.15) rotate(-9deg)',clipPath:'inset(0 0 90% 0)'},
  {opacity:1,transform:'translateY(calc(38% + 4dvh)) scale(.38) rotate(-5deg)',clipPath:'inset(0 0 32% 0)',offset:.28},
  {opacity:1,transform:'translateY(-1dvh) scale(1) rotate(1deg)',clipPath:'inset(0)',offset:.86},
  {opacity:1,transform:'none',clipPath:'inset(0)'}
 ],{delay:980,duration:1750,easing:'ease-in-out',fill:'both'})
 await reveal.finished.catch(()=>{})
 if(opening===token)actions.hidden=false
}
function show(i){
 current=i;body.replaceChildren();next.hidden=false;next.style.display='flex'
 if(i>=0){
  const prize=prizeDeck[i]||defaultPrizes[i%defaultPrizes.length]
  add('h2',prize.icon+' '+prize.title);add('p',prize.badge+'\n'+prize.desc)
  next.textContent=openedSet.size>=buttons.length?'Xáo trộn chơi lại':'Chọn hộp khác'
 }else if(i===-1){
  add('h2',cfg.letter.title);add('p',cfg.letter.paragraphs.join('\n\n')).style.textAlign='left';add('p',cfg.letter.signature+' '+cfg.senderName);next.textContent='Về cây thông'
 }else if(i===-2){
  add('h2','Một điều ước');add('p',cfg.starWish);next.textContent='Mở thư'
 }else{
  add('h2','Đêm Giáng Sinh')
  add('p','Chạm vào bất kỳ đâu trên màn hình để bật nhạc Giáng Sinh. Chạm vào cây thông để bung hạt tạo chữ MERRY CHRISTMAS. Chạm vào khung ảnh vuông đính trên cây để phóng to. Chạm trực tiếp vào 6 hộp quà may mắn ở gốc cây để thử vận may trúng lẩu/nướng, cà phê, xem phim... Ngôi sao trên đỉnh cây giấu một điều ước và lá thư dành cho em.')
  add('p','Vuốt ngang để xoay cây thông.')
  next.textContent='Đã hiểu'
 }
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
colors.forEach((_,i)=>{
 let b=document.createElement('button');b.className='gift';b.style.setProperty('--delay',-i*.8+'s');b.setAttribute('aria-label','Quà '+(i+1));b.innerHTML=box(i,'g'+i);b.onclick=()=>unwrap(i);buttons.push(b);$('#gifts').append(b)
})
$('#star').onclick=()=>show(-2);$('#help').onclick=()=>show(-3)
$('#close').onclick=()=>modal.close()
next.onclick=()=>{if(current===-1||current===-3){modal.close()}else if(current>=0){modal.close();if(openedSet.size>=buttons.length)shufflePrizes(true)}else show(-1)}
modal.onclick=e=>{if(e.target===modal&& !body.contains(e.target)){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
// Capture swipes on the scene without interfering with scrolling the letter.
let drag=null,ignoreTap=false
window.addEventListener('pointerdown',e=>{
 ignoreTap=false
 if(!curtainOpen||showT<5.2||!e.isPrimary||stage.open||modal.open||!e.target.closest('canvas,.gift,#star,.memory'))return
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX}
 e.target.closest('canvas,.gift,#star,.memory').setPointerCapture(e.pointerId)
})
function nearestGift(px,py){
 let best=0,minD=1e9,bestUnopened=-1,minUnD=1e9
 buttons.forEach((el,i)=>{
  const r=el.getBoundingClientRect()
  const d=Math.hypot(r.left+r.width/2-px,r.top+r.height/2-py)
  if(d<minD){minD=d;best=i}
  if(!openedSet.has(i)&&d<minUnD){minUnD=d;bestUnopened=i}
 })
 return bestUnopened>=0?bestUnopened:best
}
window.addEventListener('pointermove',e=>{
 if(!drag&&curtainOpen&&showT>=5.2&&e.target===c){
  c.style.cursor=(burst||hitTree(e.clientX,e.clientY)||hitBaseGifts(e.clientX,e.clientY))?'pointer':''
 }
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(Math.hypot(dx,dy)>10)ignoreTap=true
 if(ignoreTap&&Math.abs(dx)>Math.abs(dy))spin+=(e.clientX-drag.lastX)*.012
 drag.lastX=e.clientX
 trail.push([e.clientX,e.clientY,performance.now()])
})
window.addEventListener('pointerup',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dy=e.clientY-drag.y,dx=e.clientX-drag.x
 if(burst&&dy>48&&Math.abs(dy)>Math.abs(dx)){setBurst(false);ignoreTap=true}
 drag=null
})
window.addEventListener('pointercancel',()=>drag=null)
window.addEventListener('click',e=>{
 if(ignoreTap&&e.detail){e.stopPropagation();ignoreTap=false}
},true)
c.onclick=e=>{
 if(ignoreTap){ignoreTap=false;return}
 if(!curtainOpen||showT<5.2||stage.open||modal.open||viewer.open)return
 if(burst)return setBurst(false)
 if(hitBaseGifts(e.clientX,e.clientY))return unwrap(nearestGift(e.clientX,e.clientY))
 if(hitTree(e.clientX,e.clientY))setBurst(true)
}
let ac,timer,track,beat=0
const melody=[-2,0,-2,-5,-2,0,-2,-5,5,5,2,2,3,3,-2,-2,0,0,3,2,0,-2,0,-2,-5,-5,0,0,3,2,0,-2,0,-2,-5,-5]
function bell(){
 let n=melody[beat++%melody.length]
 let o=ac.createOscillator(),a=ac.createGain(),now=ac.currentTime
 o.frequency.value=440*2**(n/12);o.connect(a).connect(ac.destination)
 a.gain.setValueAtTime(.0001,now);a.gain.exponentialRampToValueAtTime(cfg.music.defaultVolume*.15,now+.015);a.gain.exponentialRampToValueAtTime(.0001,now+1.75);o.start();o.stop(now+1.8)
}
const musicBtn=$('#music')
let musicStarted=false
async function setMusic(on){
 if(cfg.music.customAudioUrl){
  track??=new Audio(cfg.music.customAudioUrl);track.loop=true;track.volume=cfg.music.defaultVolume
  try{if(on)await track.play();else track.pause()}catch{return false}
 }else{
  ac??=new AudioContext()
  try{
   if(on){await ac.resume();bell();clearInterval(timer);timer=setInterval(bell,440)}
   else{clearInterval(timer);await ac.suspend()}
  }catch{return false}
 }
 musicBtn.ariaPressed=String(on)
 return true
}
musicBtn.onclick=async function(){
 musicStarted=true
 const ok=await setMusic(this.ariaPressed!=='true')
 if(!ok)notice('Không mở được tệp nhạc')
}
async function startMusicOnTap(e){
 if(musicStarted||e.target.closest('#music'))return
 musicStarted=true
 const ok=await setMusic(true)
 if(!ok)musicStarted=false
 else{
  window.removeEventListener('pointerdown',startMusicOnTap,true)
  window.removeEventListener('click',startMusicOnTap,true)
  window.removeEventListener('keydown',startMusicOnTap,true)
 }
}
window.addEventListener('pointerdown',startMusicOnTap,true)
window.addEventListener('click',startMusicOnTap,true)
window.addEventListener('keydown',startMusicOnTap,true)

const framed=cfg.photos.slice(0,6).map((memory,i)=>{
 const el=document.createElement('button'),img=new Image()
 el.className='memory'
 el.setAttribute('aria-label',memory.title)
 img.alt=''
 if(memory.pos)img.style.objectPosition=memory.pos
 img.onerror=()=>{img.onerror=null;img.src=postcard(i)}
 img.src=memory.src&&!/memory-\d.svg$/.test(memory.src)?memory.src:postcard(i)
 el.append(img)
 el.onclick=()=>enlarge(el,i)
 $('#gifts').append(el)
 return el
})

const curtainBtn=$('#curtainBtn')
if(curtainBtn){
 document.body.classList.add('curtain-closed')
 curtainBtn.onclick=()=>{
  if(curtainOpen)return
  curtainOpen=true
  curtainBtn.classList.add('fading')
  // Burst golden-crimson sparks right on top of the star seal on the red velvet curtain.
  for(let k=0;k<65;k++){
   const a=R()*T,sp=.08+R()*.25
   sealSparks.push({
    x:X,y:h*.44,vx:cos(a)*sp,vy:sin(a)*sp,
    r:2.2+R()*3.8,life:0,max:720+R()*620,
    col:['#fff8d6','#ffd764','#ff4862','#ff94a8'][k%4],star:k%2===0
   })
  }
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){
   showT=8;summitFired=true;headerRevealed=true
   document.body.classList.remove('curtain-closed')
   startTypewriter()
   curtainBtn.hidden=true
  }else{
   setTimeout(()=>{curtainBtn.hidden=true},520)
  }
 }
}
requestAnimationFrame(frame)
const viewer=document.createElement('dialog')
viewer.id='photoView'
viewer.setAttribute('aria-label','Ảnh kỷ niệm')
viewer.innerHTML='<figure><img><figcaption><strong></strong><span></span></figcaption></figure><button aria-label="Đóng ảnh">×</button>'
document.body.append(viewer)
let activeFrame
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
viewer.onclose=()=>{
 if(activeFrame)activeFrame.style.visibility=''
 activeFrame=null
 viewer.querySelectorAll('i').forEach(el=>el.remove())
 viewer.getAnimations({subtree:true}).forEach(anim=>anim.cancel())
}
function enlarge(source,i){
 const rect=source.getBoundingClientRect(),memory=cfg.photos[i]
 const panel=viewer.querySelector('figure'),image=panel.querySelector('img')
 image.src=source.querySelector('img').src
 image.alt=memory.title
 panel.querySelector('strong').textContent=memory.title
 panel.querySelector('span').textContent=memory.caption
 activeFrame=source
 source.style.visibility='hidden'
 viewer.showModal()
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const dest=panel.getBoundingClientRect()
 const dx=rect.left+rect.width/2-dest.left-dest.width/2
 const dy=rect.top+rect.height/2-dest.top-dest.height/2
 const size=rect.width/dest.width
 const curve='cubic-bezier(.29,.08,.19,1)'
 panel.animate([
  {transform:'translate('+dx+'px,'+dy+'px) scale('+size+') rotate('+source.style.rotate+')'},
  {transform:'translate(0,0) scale(1) rotate(0deg)'}
 ],{duration:1660,easing:curve})
 panel.querySelector('figcaption').animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{delay:850,duration:850,fill:'backwards'})
 // Fireflies fan out from the moving frame and drift up along the edges.
 for(let j=0;j<128;j++){
  const mote=document.createElement('i')
  const p=R(),side=j%2?1:-1,angle=R()*T
  const x=dx*(1-p)**3,y=dy*(1-p)**3
  const endX=side*(dest.width*.47+R()*Math.min(108,w*.09))
  const endY=(R()-.5)*dest.height
  const diameter=1+R()**3*5
  mote.style.width=diameter+'px'
  viewer.append(mote)
  const at=(x,y,s)=>'translate('+x+'px,'+y+'px) scale('+s+')'
  mote.animate([
   {transform:at(x+cos(angle)*18,y+sin(angle)*18,0),opacity:0},
   {transform:at(x*.7+endX*.3,y*.7+endY*.3,1),opacity:1,offset:.19},
   {transform:at(endX,endY,.72),opacity:.94,offset:.64},
   {transform:at(endX+side*20,endY-95,0),opacity:0}
  ],{duration:1500+R()*1630,delay:p*1430,fill:'both',easing:'ease-out'}).onfinish=()=>mote.remove()
 }
}

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=open=>{$('#nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.onclick=e=>{if(!e.target.closest('#toggle'))menu(false);if(!e.target.closest('details'))$('details').open=false}
document.onkeydown=e=>{if(e.key==='Escape'){menu(false);$('details').open=false}}
all('details a').forEach(a=>a.href+=location.search)
if($('.hero')){
 const slides=all('.scene')
 let index=0
 all('.track button').forEach((btn,j)=>btn.onclick=()=>{
  index=(index+(j?1:-1)+slides.length)%slides.length
  slides.forEach((s,i)=>s.classList.toggle('on',i===index))
  const s=slides[index]
  $('#current span').textContent=s.dataset.name
  $('#current').href=s.dataset.link
  $('.track span').textContent='0'+(index+1)
  $('.track b').style.width=(index+1)*25+'%'
 })
 $('#showmap').onclick=()=>$('#map').showModal()
 $('#map .close').onclick=()=>$('#map').close()
 $('#all').onclick=()=>{all('.card').forEach(a=>a.hidden=false);$('#all').hidden=true;all('.card')[6].focus({preventScroll:true})}
 const form=$('form'),type=$('#type'),params=new URLSearchParams(location.search),mail=$('#mail').textContent
 type.onchange=()=>{$('#f5').parentElement.hidden=$('#f5').disabled=!type.selectedIndex}
 type.selectedIndex=params.has('pro')?1:0;type.onchange()
 const options=all('#places option'),place=params.get('lieu')
 options.forEach(o=>{if(o.value===place)$('#f9').value=o.textContent;o.value=o.textContent})
 $('#f9').setAttribute('list','places')
 if(place==='marees')$('#f9').value=$('#marees h2').textContent
 function message(){return type.value+'\n\n'+[...new FormData(form)].filter(([k,v])=>v.trim()).map(([k,v])=>k+' : '+v).join('\n')}
 const out=$('output')
 async function copy(value){
  try{await navigator.clipboard.writeText(value);out.textContent=out.dataset.ok;setTimeout(()=>out.textContent='',3000)}
  catch{out.replaceChildren(document.createElement('textarea'));out.firstChild.value=value;out.firstChild.select()}
  out.scrollIntoView({block:'nearest'})
 }
 $('#copy').onclick=()=>copy(mail)
 $('#message').onclick=()=>copy(message())
 form.onsubmit=e=>{e.preventDefault();location.href='mailto:'+mail+'?subject='+encodeURIComponent(type.value+' — '+$('#f9').value)+'&body='+encodeURIComponent(message())}
}
all('.switch button').forEach((btn,i)=>btn.onclick=()=>{
 all('.switch button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 all('.tidal img').forEach((img,j)=>img.hidden=i!==j)
})
if($('#viewer')){
 const frames=all('.frame'), reel=$('.reel'), viewer=$('#viewer'), movie=$('#movie'),video=$('#movie video')
 let selected=0
 function display(n){
  selected=(n+frames.length)%frames.length
  const frame=frames[selected], image=$('#viewer img')
  image.src=frame.dataset.photo
  image.alt=frame.querySelector('img').alt
  $('#viewer span').textContent=image.alt+' · '+(selected+1)+' / '+frames.length
 }
 frames.forEach((f,i)=>f.onclick=()=>{display(i);viewer.showModal()})
 all('#viewer .row button').forEach((btn,i)=>btn.onclick=()=>display(selected+(i?1:-1)))
 viewer.onkeydown=e=>{if(e.key==='ArrowRight')display(selected+1);if(e.key==='ArrowLeft')display(selected-1)}
 all('.gallery .stack button').forEach((btn,i)=>btn.onclick=()=>{
  const edge=reel.scrollWidth-reel.clientWidth
  if(i && reel.scrollLeft>=edge-2)reel.scrollTo(0,0)
  else if(!i && reel.scrollLeft<2)reel.scrollTo(edge,0)
  else reel.scrollBy((i?1:-1)*(frames[1].offsetLeft-frames[0].offsetLeft),0)
 })
 $('#watch').onclick=()=>{movie.showModal();video.play().catch(()=>{})}
 movie.onclose=()=>{video.pause();video.currentTime=0}
 for(const modal of [movie,viewer])modal.querySelector('.close').onclick=()=>modal.close()
}

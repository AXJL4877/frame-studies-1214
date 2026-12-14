'use strict';
const $=s=>document.querySelector(s), viewer=$('#viewer'),cards=$('#cards'),msg=$('#msg'),byId=new Map(frames.map(f=>[f.id,f])),key='frame-studies-v1';
let saved=new Set(),chosen='',picks=false,visible=[],current=null,timer;
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>byId.has(id)))}catch{}
const query=new URLSearchParams(location.search);
let shared=new Set((query.get('s')||'').split(',').filter(id=>byId.has(id)));
const base=location.origin+location.pathname;
const tags=['全部','镜头设计','主动分镜','角色互动','情节推进','视听表达','大动态','细腻表演','首尾帧','短提示成片','45 秒叙事'];
const mark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18l-7-4-7 4z"/></svg>';
for(let [id,field] of [['group','g'],['model','m']]){
 const el=$('#'+id);
 for(let v of new Set(frames.map(f=>f[field])))el.add(new Option(v,v));
 el.onchange=render;
}
tags.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.value=i?t:'';b.onclick=()=>{chosen=b.value;render()};$('#filters').append(b)});
function render(){
 const g=$('#group').value,m=$('#model').value;
 visible=frames.filter(f=>(!shared.size||shared.has(f.id))&&(!picks||saved.has(f.id))&&(!chosen||f.tags.includes(chosen))&&(!g||g===f.g)&&(!m||m===f.m));
 $('#counter').textContent=(shared.size?'分享选片 · ':'')+visible.length+' / '+frames.length;
 $('#reset').textContent=shared.size?'查看全集':'重置筛选';
 for(let b of $('#filters').children)b.setAttribute('aria-pressed',b.value===chosen);
 $('#picks').textContent='收藏 '+saved.size;$('#picks').classList.toggle('on',picks);
 $('#empty').hidden=!!visible.length;
 cards.innerHTML=visible.map((f,i)=>'<article><button class="art" data-show="'+f.id+'"><span class="photo"><img loading="'+(i<6?'eager':'lazy')+'" src="sm/'+f.id.toLowerCase()+'.webp" alt="'+f.t+' '+f.id+'"></span><span class="cap"><b>'+f.t+'</b><code>'+f.id+'</code></span><span class="tags">'+f.tags.join('<i>·</i>')+'</span></button><button class="save '+(saved.has(f.id)?'on':'')+'" aria-label="收藏 '+f.id+'" aria-pressed="'+saved.has(f.id)+'" data-save="'+f.id+'">'+mark+'</button></article>').join('');
}
function url(id){return base+(shared.size?'?s='+[...shared].join(','):'')+(id?'#'+id:'')}
function preview(f){
 if(!f)return;current=f;let idx=visible.indexOf(f);
 $('#large').src=f.url;$('#large').alt=f.t;$('#num').textContent=f.id+'   /   '+f.g+(idx>=0?'     '+(idx+1)+' / '+visible.length:'');
 $('#title').textContent=f.t;$('#points').textContent=f.tags.join('  ·  ');$('#detail').textContent=f.desc;
 $('#meta').textContent=f.m+'   ·   '+f.w+' × '+f.h;
 $('#download').href=$('#open').href=f.url;$('#download').download=f.id+'-'+f.t+'.'+f.url.split('.').pop();
 $('#star').textContent=saved.has(f.id)?'已收藏':'收藏';$('#star').classList.toggle('on',saved.has(f.id));
 if(!viewer.open)viewer.showModal();
 history.replaceState(null,'',url(f.id));
}
function step(n){if(visible.length)preview(visible[(visible.indexOf(current)+n+visible.length)%visible.length])}
function toggle(id){
 saved.has(id)?saved.delete(id):saved.add(id);
 try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
 render();if(viewer.open)preview(current);
}
cards.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.show)preview(byId.get(b.dataset.show));else toggle(b.dataset.save)};
$('#star').onclick=()=>toggle(current.id);
$('#picks').onclick=()=>{picks=!picks;render()};
$('#reset').onclick=()=>{chosen='';picks=false;shared.clear();$('#model').value=$('#group').value='';history.replaceState(null,'',base);render()};
$('#close').onclick=()=>viewer.close();
viewer.onclose=()=>{current=null;history.replaceState(null,'',url());msg.hidden=true};
$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{if(!viewer.open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let x,y;
$('.canvas').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
$('.canvas').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step(dx<0?1:-1)};
function say(t){clearTimeout(timer);(viewer.open?viewer:document.body).append(msg);msg.textContent=t;msg.hidden=false;timer=setTimeout(()=>msg.hidden=true,2600)}
async function copy(link,txt){try{await navigator.clipboard.writeText(link);say(txt)}catch{window.prompt('复制链接',link)}}
$('#one').onclick=()=>copy(base+'#'+current.id,'已复制单张链接');
$('#share').onclick=()=>{const ids=saved.size&&!picks?[...saved]:visible.map(f=>f.id);if(!ids.length)return say('请先选择图片');const all=ids.length===frames.length;copy(base+(all?'':'?s='+ids.join(',')),all?'已复制全集链接':'已复制 '+ids.length+' 张选片链接')};
render();if(location.hash)preview(byId.get(location.hash.slice(1)));
window.onhashchange=()=>{let f=byId.get(location.hash.slice(1));if(f)preview(f);else if(viewer.open)viewer.close()};

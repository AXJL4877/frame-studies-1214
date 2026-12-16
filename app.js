'use strict';
const $=s=>document.querySelector(s), viewer=$('#viewer'),cards=$('#cards'),msg=$('#msg'),byId=new Map(frames.map(f=>[f.id,f])),key='frame-studies-v1';
let saved=new Set(),chosen='',picks=false,visible=[],current=null,timer;
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>byId.has(id)))}catch{}
const query=new URLSearchParams(location.search);
let shared=new Set((query.get('s')||'').split(',').filter(id=>byId.has(id)));
let mode=query.get('view')==='clean'?'clean':'type';
if(!shared.size && query.get('set')==='director' && (!location.hash||byId.get(location.hash.slice(1))?.typeUrl))chosen='导演思维';
const collections={seedance:'Seedance 2.6',material:'材质拼贴',collage:'选框拼贴',flat:'平涂拼贴',paint:'双城拼贴',arc:'双城原系列',select:'主选',more:'候选'};
const collagePrefixes={material:'MAT-',collage:'MIX-',flat:'MIX-F',paint:'MIX-D'};
let collection=Object.hasOwn(collections,query.get('set'))?query.get('set'):'';
if(shared.size)collection='';
function matches(f,c){
 if(!c)return true;
 if(c==='seedance')return f.id.startsWith('SD-');
 if(collagePrefixes[c])return f.id.startsWith(collagePrefixes[c]);
 return f.id.startsWith('ARC-')&&(c==='arc'||(c==='select')===f.pick);
}
if(location.hash && byId.has(location.hash.slice(1)) && !matches(byId.get(location.hash.slice(1)),collection))collection='';
if(collection==='seedance' && location.hash && !byId.get(location.hash.slice(1))?.typeUrl)mode='clean';
const titled=f=>mode==='type'&&!!f.typeUrl;
const asset=f=>titled(f)?f.typeUrl:f.url;
const thumb=f=>'sm/'+f.id.toLowerCase()+(titled(f)?'-type':'')+'.webp';
const variant=f=>f.typeUrl?(titled(f)?'有字':'无字'):'';
const labels=f=>f.id.startsWith('SD-')?[f.action, f.typeUrl?(titled(f)?'有字海报':'无字底图'):f.tags[0]+' · 仅无字']:(f.action?[f.action,...f.tags]:f.tags);
const base=location.origin+location.pathname;
const tags=['全部','导演思维','AIGC','镜头设计','主动分镜','角色互动','情节推进','视听表达','大动态','细腻表演','首尾帧','短提示成片','45 秒叙事'];
const mark='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18l-7-4-7 4z"/></svg>';
for(let [id,field] of [['group','g'],['model','m']]){
 const el=$('#'+id);
 for(let v of new Set(frames.map(f=>f[field])))el.add(new Option(v,v));
 el.onchange=render;
}
tags.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.value=i?t:'';b.onclick=()=>{chosen=b.value;collection="";shared.clear();$("#group").value="";$("#model").value="";render();history.replaceState(null,'',url())};$('#filters').append(b)});
for (const [k,v] of Object.entries(collections)){
 const b=document.createElement('button'); b.textContent=v+' '+frames.filter(f=>matches(f,k)).length;
 b.value=k;b.onclick=()=>{collection=k;chosen='';picks=false;shared.clear();$('#group').value=$('#model').value='';render();history.replaceState(null,'',url())};$('#updates').append(b)
}
function syncMode(){
 $('#gridMode').hidden=!visible.some(f=>f.typeUrl);
 $('#largeMode').hidden=!current?.typeUrl;
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{
 mode=b.dataset.mode;
 render();
 if(viewer.open)preview(current);else history.replaceState(null,'',url());
};
function render(){
 const g=$('#group').value,m=$('#model').value;
 visible=frames.filter(f=>matches(f,collection)&&(!shared.size||shared.has(f.id))&&(!picks||saved.has(f.id))&&(!chosen||f.tags.includes(chosen))&&(!g||g===f.g)&&(!m||m===f.m));
 const seedance=collection==='seedance';
 const cleanCount=visible.length;
 const paired=seedance?visible.filter(f=>f.typeUrl):[];
 if(seedance && visible.length && !paired.length)mode='clean';
 if(seedance && mode==='type')visible=paired;
 syncMode();
 for(const btn of $('#gridMode').querySelectorAll('[data-mode]')){
  const type=btn.dataset.mode==='type';
  btn.textContent=(type?'有字':'无字')+(seedance?' '+(type?paired.length:cleanCount):'');
 }
 cards.classList.toggle('landscape',visible.length>0&&visible.every(f=>f.w>f.h));
 $('h1').innerHTML=(collection==='seedance'?'Seedance 2.6':collection==='material'?'材质拼贴':collagePrefixes[collection]?'KLING 4.5 拼贴':collection||chosen==='导演思维'?'导演思维':'镜头与故事')+'<span>.</span>';
 $('#counter').textContent=(shared.size?'分享选片 · ':'')+visible.length+' / '+frames.length;
 $('#reset').textContent=shared.size?'查看全集':'重置筛选';
 for(let b of $('#filters').children)b.setAttribute('aria-pressed',!collection&&b.value===chosen);
 for(let b of $('#updates').children)b.setAttribute('aria-pressed',b.value===collection);
 $('#picks').textContent='收藏 '+saved.size;$('#picks').classList.toggle('on',picks);
 $('#empty').hidden=!!visible.length;
 cards.innerHTML=visible.map((f,i)=>'<article><button class="art" data-show="'+f.id+'"><span class="photo"><img loading="'+(i<8?'eager':'lazy')+'" src="'+thumb(f)+'" alt="'+f.t+' '+f.id+' '+variant(f)+'"></span><span class="cap"><b>'+f.t+'</b><code>'+f.id+'</code></span><span class="tags">'+labels(f).join('<i>·</i>')+'</span></button><button class="save '+(saved.has(f.id)?'on':'')+'" aria-label="收藏 '+f.id+'" aria-pressed="'+saved.has(f.id)+'" data-save="'+f.id+'">'+mark+'</button></article>').join('');
}
function url(id,ids=shared,series=chosen){
 const q=['view='+mode];
 if(ids.size)q.push('s='+[...ids].join(','));
 else if(collection==='seedance'&&id&&byId.get(id)?.id.startsWith('SD-'))q.push('set=seedance');
 else if(collection&&series===chosen)q.push('set='+collection);
 else if(series==='导演思维')q.push('set=director');
 return base+'?'+q.join('&')+(id?'#'+id:'');
}
function preview(f){
 if(!f)return;current=f;let idx=visible.indexOf(f);
 syncMode();
 const path=asset(f),version=variant(f);
 const large=$('#large');
 if(large.getAttribute('src')!==path){
  large.style.opacity='0';
  large.onload=()=>{large.style.opacity='1'};
  large.onerror=()=>{large.style.opacity='1';say('图片加载失败，请刷新后重试')};
  large.src=path;
 }
 large.alt=f.t+' '+version;$('#num').textContent=f.id+'   /   '+f.g+(idx>=0?'     '+(idx+1)+' / '+visible.length:'');
 $('#title').textContent=f.t;$('#points').textContent=labels(f).join('  ·  ');$('#detail').textContent=f.desc;
 $('#meta').textContent=(version?version+'版   ·   ':'')+f.m+'   ·   '+f.w+' × '+f.h;
 $('#download').href=$('#open').href=path;
 $('#download').textContent=version?'下载'+version+'版':'下载原图';
 $('#download').download=f.id+'-'+f.t+(version?'-'+version:'')+'.'+path.split('.').pop();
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
let beforeCollection='',beforePicks='';$('#picks').onclick=()=>{picks=!picks;if(picks){beforePicks=chosen;beforeCollection=collection;collection='';chosen=''}else {chosen=beforePicks;collection=beforeCollection}render()};
$('#reset').onclick=()=>{collection='';beforePicks='';chosen='';picks=false;shared.clear();$('#model').value=$('#group').value='';history.replaceState(null,'',url());render()};
$('#close').onclick=()=>viewer.close();
viewer.onclose=()=>{current=null;history.replaceState(null,'',url());msg.hidden=true};
$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
document.addEventListener('keydown',e=>{if(!viewer.open)return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let x,y;
$('.canvas').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
$('.canvas').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step(dx<0?1:-1)};
function say(t){clearTimeout(timer);(viewer.open?viewer:document.body).append(msg);msg.textContent=t;msg.hidden=false;timer=setTimeout(()=>msg.hidden=true,2600)}
async function copy(link,txt){try{await navigator.clipboard.writeText(link);say(txt)}catch{window.prompt('复制链接',link)}}
$('#one').onclick=()=>copy(url(current.id,new Set(),''),'已复制单张链接');
$('#share').onclick=()=>{const ids=saved.size&&!picks?[...saved]:visible.map(f=>f.id);if(!ids.length)return say('请先选择图片');const all=ids.length===frames.length;copy(url(null,new Set(all?[]:ids),''),all?'已复制全集链接':'已复制 '+ids.length+' 张选片链接')};
render();if(location.hash)preview(byId.get(location.hash.slice(1)));
window.onhashchange=()=>{let f=byId.get(location.hash.slice(1));if(f)preview(f);else if(viewer.open)viewer.close()};

'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const {pages,files,groups,links}=shelf;
const books=[
 ['设备与真空基础','从真空室、泵组到第一层膜，认识车间常用术语。','入门'],
 ['工艺员实训','从判首件到做试验，跟着一张模拟工单练习。','实训'],
 ['黄色程序表','按四个页签查字段，分清每层、每步和每炉。','程序'],
 ['膜厚与现场分析','看懂角度、温差、修正板和伞架圈层的关系。','现场'],
 ['控制柜逐项读','对照 JEOL、离子源、射频电源和抽气画面。','面板'],
 ['新柯隆设备读图','看懂 MIC、ARC、离子源面板和光学膜厚仪。','新柯隆']
];
const order=[0,4,2,3,5,1],pad=i=>String(i).padStart(2,'0');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const get=(n,i)=>pages.find(p=>p.k===+n&&p.i===+i), key=p=>p.k+'/'+p.i,byKey=s=>get(...s.split('/')),url=p=>'#read/'+key(p);
const slug=k=>+k===5?'新柯隆':+k===4?'面板':('第 '+pad(k)+' 册');
const local=new Map(),storeKey='coating-record-v1';
let state={saved:[],seen:[],done:[]};
try{const rec=JSON.parse(localStorage.getItem(storeKey));if(rec)for(const k of Object.keys(state))if(Array.isArray(rec[k]))state[k]=rec[k].filter(x=>typeof x==='string'&&byKey(x));}catch{}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}}
function norm(s){return s.normalize('NFKC').toLowerCase().replace(/[\s\-·_\/·、，]/g,'')}
const rawText=s=>{const el=document.createElement('div');el.innerHTML=s;return el.textContent.replace(/\s+/g,' ').trim()};
const index=pages.map(p=>({p,head:norm(p.title),text:norm((p.k===5?'新柯隆 新科隆 SHINCRON シンクロン ':'')+p.title+' '+p.cat+' '+p.lead+' '+rawText(p.html)),short:norm(p.lead)}));
const app=$('#app');
$('#sbtn').innerHTML=icon('search');$('#favbtn').innerHTML=icon('save')+'<span>我的学习</span>';
const chips=['新柯隆','卤素灯','Step 1','膜厚','温差','阻蒸','修正板'];
const chipHtml=()=>chips.map(v=>`<a href="#search/${encodeURIComponent(v)}">${v}</a>`).join('');
function searchInput(v='',hint='搜设备、参数、故障，例如「外圈偏色」'){
 return `<form id="find" class="find">${icon('search')}<input id="query" type="search" autocomplete="off" aria-label="搜索全部课程" placeholder="${hint}" value="${esc(v)}"><button>搜索</button></form>`
}
function go(to){if(location.hash===to)render();else location.hash=to}
function subtitle(t,ref='',label='浏览全部'){
 return `<div class="sub"><h2>${t}</h2>${ref?`<a href="${ref}">${label} ${icon('arrow')}</a>`:''}</div>`
}
function pagehead(label,title,desc){return `<div class="pagehead"><small>${label}</small><h1>${title}</h1><p>${desc}</p></div>`}
function bookCard(k){
 const [name,desc]=books[k],len=pages.filter(p=>p.k===k).length,completed=state.done.filter(x=>x.startsWith(k+'/')).length;
 return `<a class="book b${k}" href="#courses/${k}"><div class="booktop"><div><span class="code">${k===5?'SHINCRON':k===4?'控制柜':'手册 '+pad(k)}</span><h3>${name}</h3></div>${art(k)}</div><p>${desc}</p><div class="mini"><span>${k>=4?len+' 节':len+' 页'}${completed?'　·　完成 '+completed:''}</span>${icon('arrow')}</div></a>`
}
function hrow(p,desc=false){
 const done=state.done.includes(key(p));
 return `<a href="${url(p)}" class="item b${p.k}"><i class="num">${done?icon('tick'):pad(p.i)}</i><div><b>${esc(p.title)}</b>${desc?`<small>${books[p.k][0]}　·　${esc(p.lead)}</small>`:''}</div>${icon('chevron')}</a>`
}
const shortcuts=[
 ['fields','程序字段对照','查 86 个字段与单位','list'],['read/3/11','伞架圈层计算','输入十二点膜厚','lab'],['read/3/19','不良现象速查','从偏色、脱膜找线索','search'],['read/1/43','现场记录单','首件、盘位与异常','book']
];
const labEntry='<div class="labentry"><b>零基础入门 · 看现场，认面板</b><a href="#start">实机视频</a><a href="#start/screen">点图识屏</a><a href="#start/sim">模拟按键</a><a href="#start/words">查术语</a></div>';
function home(){
 const last=state.seen[0]&&byKey(state.seen[0]);
 return `<section class="hero"><div class="copy"><div class="eyeline"><i></i>OPTORUN　 /　SHINCRON</div><h1>光驰与新柯隆</h1><p>光学镀膜实训室　·　从设备读图到工艺分析</p>${searchInput()}<div class="tags">${chipHtml()}</div></div><div class="artbox">${chamber()}<small>真空室示意　·　点击标注查看原理</small></div></section>
 ${labEntry}
 <div class="fast">${shortcuts.map(([h,t,d,ic])=>`<a href="#${h}"><i>${icon(ic)}</i><div><b>${t}</b><small>${d}</small></div>${icon('chevron')}</a>`).join('')}</div>
 ${last?`<a class="resume" href="${url(last)}"><span>继续阅读</span><b>${esc(last.title)}</b>${icon('arrow')}</a>`:''}
 ${subtitle('按顺序学','#courses','全部课程')}<div class="books">${order.map(bookCard).join('')}</div>
 <div class="cols"><div>${subtitle('从车间问题出发','#read/3/19','异常速查')}<div class="box">${['5/1','5/4','2/3','3/10','3/20'].map(x=>hrow(byKey(x))).join('')}</div></div>
 <div>${subtitle('动手练一练','#practice','更多练习')}<div class="box">${['3/4','1/17','1/35','1/39','1/53'].map(x=>hrow(byKey(x))).join('')}</div></div></div>`
}
function showSearch(t){
 const q=norm(t),terms=t.trim().split(/\s+/).map(norm).filter(Boolean);
 const aliases={'新科隆':'新柯隆','新柯隆':'新科隆','新柯龙':'新柯隆','新科龙':'新柯隆','镀膜材料':'膜料','阻蒸':'电阻加热','步骤':'step','温度差':'温差','圈差':'圈间','伞盘':'伞架','光驰标志':'黄色','黄表':'黄色','拉膜':'附着','炉子':'真空室','光控灯':'卤素灯','膜厚计':'晶控','厚度计':'晶控','两步':'step','第一步':'step1','一步两步':'step','伞架圈层':'圈层','掉膜':'脱膜','颜色':'偏色'};
 const alt=aliases[q]||'~~~~';
 const results=index.map(x=>({p:x.p,s:x.head.includes(q)?8:x.head.includes(alt)?7:x.short.includes(q)?6:x.text.includes(q)?5:x.text.includes(alt)?4:terms.length&&terms.every(w=>x.text.includes(w))?3:0})).filter(r=>r.s).sort((a,b)=>b.s-a.s);
 const panel=$('#results');
 if(!q){panel.innerHTML=subtitle('常看主题')+'<div class="box">'+['0/26','0/27','2/3','3/11','3/19','1/35'].map(x=>hrow(byKey(x),true)).join('')+'</div>';return}
 const fields=Object.values(groups).flatMap(g=>g.rows).filter(r=>norm(r.join('')).includes(q));
 const termsFound=startLab.hasTerm(t);
 panel.innerHTML=(termsFound?`<a class="resume" href="#start/words/${encodeURIComponent(t)}">术语入门 · ${termsFound} 个相关解释 ${icon('arrow')}</a>`:'')+(/实拍|实机|操作|操控|入门|视频|按键|术语|基础|模拟/.test(q)?labEntry:'')+subtitle('找到 '+results.length+' 个页面')+(fields.length?`<a class="resume" href="#fields/all/${encodeURIComponent(t)}">查程序表里的 ${fields.length} 个匹配字段 ${icon('arrow')}</a>`:'')+(results.length?'<div class="box">'+results.map(r=>hrow(r.p,true)).join('')+'</div>':empty('没找到对应内容，试试更短的词，如“圈层”或“速率”。'));
}
function empty(t){return `<div class="empty">${t}</div>`}
function tabs(k){
 return `<div class="tabs">${order.map(n=>`<a class="${n===k?'active':''}" href="#courses/${n}">${books[n][0]}</a>`).join('')}</div>`
}
function toc(k){
 const ps=pages.filter(p=>p.k===k);
 return (k===5?pagehead('SHINCRON　/　シンクロン','新柯隆设备与工艺','先看实机视频，再用模拟面板练读数。下方课程可按问题查阅。'):pagehead('课程目录','全部课程','按学习顺序从真空室开始，也可以随时切换到程序表或实训。'))+(k===5?labEntry:'')+tabs(k)+`<div class="course b${k}">${art(k)}<div><h2>${books[k][0]}</h2><p>${books[k][1]}</p></div><a class="primary" href="#read/${k}/1">开始阅读 ${icon('arrow')}</a></div><div class="toclist">${ps.map((p,i)=>(i===0||p.cat!==ps[i-1].cat?`<h3>${esc(p.cat)}</h3>`:'')+hrow(p)).join('')}</div>`
}
function saved(){
 return pagehead('学习记录','我的学习','收藏、阅读进度和浏览记录仅保存在当前浏览器。')+
 `<div class="stats">${['已收藏','已学完','读过的页面'].map((l,i)=>`<span><b>${state[['saved','done','seen'][i]].length}</b>${l}</span>`).join('')}</div>`+
 ['saved','done','seen'].map((k,i)=>subtitle(['我的收藏','已学完','最近阅读'][i])+(state[k].length?'<div class="box">'+state[k].map(x=>hrow(byKey(x))).join('')+'</div>':empty(['在阅读页点“收藏”，就能在这里找到。','阅读后可在文末标记学完。','进入任意课程开始阅读。'][i]))).join('')
}
function practice(){
 return pagehead('练习与自测','先算一遍，再对照答案','所有输入均在当前浏览器计算。题目使用教学数据，不用于生产判定。')+labEntry+'<div class="cols">'+[
 ['在线计算',['3/11','3/4','0/6','1/6']],['设备和程序自测',['0/28','4/2','2/3','2/13']],
 ['工艺员模拟考',['1/39','1/40','1/41','1/53','1/54']],['现场记录与提案',['1/43','1/44','1/45','1/46','1/47']],
 ['首件与测量分析',['1/17','1/19','1/20','1/21']],['试验和数据改善',['1/31','1/32','1/35','1/36']]
 ].map(([title,ids])=>'<div>'+subtitle(title)+'<div class="box">'+ids.map(x=>hrow(byKey(x))).join('')+'</div></div>').join('')+'</div>'
}

const fieldMaps=['batch','layer','pressure','aux','step','motion','xtal','ibs'];
const chapters=[5,6,7,8,3,9,10,11];
const masks={process:[0,1,2,3],hi:[4,5,6],lo:[4,5,6],ibs:[7],all:[0,1,2,3,4,5,6,7]};
function fieldSheet(filter,q){
 const tabs=[['all','全部'],['process','Process'],['hi','Material (Hi)'],['lo','Material (Lo)'],['ibs','IBS']];
 return pagehead('光驰 ACS　/　黄色程序表','程序字段对照','下表为光驰旧版 ACS 的 86 个字段。按页签或输入中英文关键词查找。')+
 '<a class="shinLink" href="#read/5/4">查看新柯隆 NIS-120-B2 触摸屏 26 项对照 →</a>'+
 `<div class="sheetnav">${tabs.map(([v,k])=>`<a class="${v===filter?'active':''}" href="#fields/${v}">${k}</a>`).join('')}</div><div class="filter">${icon('search')}<input id="fieldq" type="search" value="${esc(q)}" placeholder="查字段，如 Hold Power、坩埚、气体" aria-label="查找程序字段"></div><div id="fieldList"></div>`
}
function fieldRows(mode,t){
 let num=0;
 const tables=masks[mode].map(n=>{
  const g=groups[fieldMaps[n]],query=norm(t);
  const rows=g.rows.filter(r=>norm([g.title,...r].join('')).includes(query));
  if(!rows.length)return '';
  num+=rows.length;
  return `<div class="group">${subtitle(g.title,'#read/2/'+chapters[n],'对应讲解')}<div class="scroll"><table class="xt"><thead><tr><th>原表字段</th><th>含义</th><th>单位 / 选项</th><th>怎样理解</th></tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')}</tbody></table></div></div>`
 }).join('');
 const mat=mode==='hi'||mode==='lo';
 $('#fieldList').innerHTML=`<p class="info">共 ${num} 个字段。${mat?'当前查看'+(mode==='hi'?'高':'低')+'折射率材料页。两页字段结构相同，具体材料和数值独立。':'按旧版 ACS 分组。Hi 和 Lo 的同名字段只统计一次。'} <a href="#read/2/3">Step 和 Layer 怎么分？</a></p>`+(tables||empty('这个页签下没有匹配项，请换一个关键词或切到“全部”。'))
}
function yellow(){
 return `<div class="yellow"><div>Process Sheet　/　课程示例</div><div class="scroll"><table><thead><tr><th>Layer</th><th>Material</th><th>Glass</th><th>Control</th><th>Gain</th></tr></thead><tbody>
 ${['H0　Ta₂O₅','L0　SiO₂-P8-2','H0　Ta₂O₅'].map((v,i)=>`<tr><td><button data-layer="${i}">${i+1}　查看</button></td><td>${v}</td><td>${[1,2,1][i]}</td><td>LightRatioPeak</td><td>${['1 V','200 mV','Auto'][i]}</td></tr>`).join('')}</tbody></table></div><div id="layerText" aria-live="polite"></div></div>`
}
function localLink(n,i=1,label=''){
 const name=files[n],isPdf=name.endsWith('.pdf');
 const l=esc(label||name.replace(/^[^/]+\//,'').replaceAll('_',' '));
 if(!local.has(n))return '';
 return `<a class="btn" target="_blank" rel="noopener noreferrer" ${isPdf?'':'download="'+esc(name.split('/').pop())+'"'} href="${local.get(n)}${isPdf?'#page='+i:''}">${l} ${icon('ext')}</a>`
}
function mountBtn(label='选择本机学习包'){
 return `<button class="btn" data-pick>${icon('folder')}${label}</button>`
}
function localBar(p){
 const [n,pg]=p.original||[p.k<4?p.k:0,p.k<4?p.i:[13,16,18,18,7,24][p.i-1]];
 const has=local.has(n);
 return `<aside class="local"><div><b>${has?'对照本地原件':'查看本地原图'}</b><small>${has?'已连接学习包，点页码打开原件。':'选取“光驰面板学习包”或“新柯隆_SHINCRON”即可查看对应原件。文件只在本机打开。'}</small></div><div>${has?localLink(n,pg,(p.k===5?'资料 '+files[n].split('/').pop().slice(0,2):pad(n)+' 讲义')+' · 第 '+pg+' 页'):mountBtn('选择文件夹')}${p.extra.map(([n,i])=>localLink(n,i,files[n].split('/').pop().slice(0,2)+' · 第 '+i+' 页')).join('')}</div></aside>`
}
function library(){
 return pagehead('参考与原件','资料库','公共资料按来源链接打开。完整手册、原图和厂内实拍可在本机对照。')+labEntry+
 `<div class="connection"><h2>本地学习包</h2><p>在电脑上选择桌面的“光驰面板学习包”或单独的“新柯隆_SHINCRON”文件夹，即可从课程跳到相应 PDF 页。浏览器可能提示上传文件，本站仅匹配文件名并在本地打开，没有上传接口。刷新后需重新选择。</p>
 ${mountBtn(local.size?'重新选择':'选择学习包文件夹')} ${local.size?`<button class="btn" id="unbind">断开连接</button>　已识别 ${local.size} 份文件`:'<span class="info">　无需连接也能阅读全部课程和练习。</span>'}
 ${local.size?'<div class="localfiles">'+files.map((f,i)=>localLink(i)).join('')+'</div>':''}</div>`+
 subtitle('按用途找资料')+'<div class="box">'+['5/10','5/3','0/29','0/30','1/49','1/50','1/51','1/52','2/14','3/23'].map(x=>hrow(byKey(x))).join('')+'</div>'+
 subtitle('公开参考链接')+`<p class="info">来自讲义的 ${links.length} 个外部入口。论文和岗位网页可能迁移或需要访问权限。</p><div class="filter">${icon('search')}<input id="linksq" type="search" placeholder="查标题或来源，如 光驰、NIST" aria-label="搜索资料"></div><div class="resources">${links.map(([name,l])=>`<a target="_blank" rel="noopener noreferrer" href="${esc(l)}"><b>${esc(name)}</b><small>${new URL(l).hostname} ↗</small></a>`).join('')}</div><p id="resnone" hidden>没有匹配的参考链接。</p>`
}
const more={
 '5/1':['5/3','5/4','5/10'],'5/4':['5/5','5/9'],'5/6':['3/10','3/11','3/12'],'5/7':['3/6','5/6'],'5/8':['3/20','1/35'],
 '0/6':['4/5','1/10'],'2/3':['2/2','2/12','3/17'],'3/11':['3/10','3/12','1/44'],'3/6':['3/5','3/14'],'3/7':['2/4','2/3'],'3/12':['3/11','3/13'],'3/20':['1/35','1/36','1/46'],'3/14':['3/15','3/18'],'3/18':['1/27','1/22'],'3/8':['1/21','3/10'],'2/4':['1/7','3/7'],'1/43':['1/44','1/45','1/46']
};
function reading(p){
 const k=p.k,ps=pages.filter(x=>x.k===k),id=key(p);
 const prev=ps[p.i-2],next=ps[p.i];
 const list=ps.map(x=>`<a class="${x===p?'now':''}" href="${url(x)}"><i>${pad(x.i)}</i>${esc(x.title)}</a>`).join('');
 return `<div class="bread"><a href="#home">首页</a> / <a href="#courses/${k}">${books[k][0]}</a> / ${pad(p.i)}</div>
 <div class="read"><aside class="side"><b>${books[k][0]}</b><div>${list}</div></aside>
 <article class="lesson"><details class="mobileList"><summary>本册目录 · ${ps.length} 节</summary>${list}</details>
 <div class="toolbar"><strong>${slug(k)}　/　${pad(p.i)} · ${pad(ps.length)}</strong><button id="save"></button><button id="print">${icon('print')}打印</button></div>
 <h1>${esc(p.title)}</h1><p class="lede">${esc(p.lead)}</p>
 ${k===5?'<div class="lablinks"><a href="#start">看实机视频 ↗</a><a href="#start/screen">点图识屏</a><a href="#start/sim">模拟按键</a><a href="#start/words">查术语</a></div>':''}
 ${p.photo||p.original||p.extra.length?localBar(p):''}
 <div class="prose">${id==='2/1'?yellow():diagram(p)}${p.html}</div>
 ${k===5?'<a class="smallLink" href="#read/5/10">新柯隆原件目录及图号 →</a>':''}
 ${k===2?'<a class="smallLink" href="#fields">查看 86 个程序字段 →</a>':''}
 <div class="cites">${p.foot}${p.photo?'　图号对应本地原册，站内示意图用于说明原理。':''}</div>
 ${more[id]?'<div class="related">'+more[id].map(x=>`<a href="#read/${x}">${esc(byKey(x).title)} ↗</a>`).join('')+'</div>':''}
 <div class="bottom"><a href="${prev?url(prev):'#courses/'+k}">${icon('back')} ${prev?'上一页':'目录'}</a><button class="btn" id="done"></button><a href="${next?url(next):'#courses'}">${next?'下一页':'全部课程'} ${icon('arrow')}</a></div></article></div>`
}
function track(p){
 const id=key(p);
 state.seen=[id,...state.seen.filter(x=>x!==id)];persist();
 function refresh(){
  const saved=state.saved.includes(id),done=state.done.includes(id);
  $('#save').innerHTML=icon('save')+(saved?'已收藏':'收藏');
  $('#save').classList.toggle('chosen',saved);$('#save').setAttribute('aria-pressed',saved);
  $('#done').innerHTML=icon('tick')+(done?'已学完':'标记学完');$('#done').classList.toggle('chosen',done);$('#done').setAttribute('aria-pressed',done);
 }
 for(const [button,prop]of [['save','saved'],['done','done']])$('#'+button).onclick=()=>{state[prop]=state[prop].includes(id)?state[prop].filter(x=>x!==id):[id,...state[prop]];persist();refresh()};
 refresh();$('#print').onclick=()=>window.print();
 const side=$('.side div'),now=$('.side .now');side.scrollTop=now.offsetTop-side.offsetTop-side.clientHeight*.38;
 if(id==='3/11'||id==='3/4')calculators();
 if(id==='2/1'){
  const select=j=>{
   $('#layerText').textContent=['第一层引用 H0，光控看 1 号监控片，预期光量上升。','第二层改用 L0 和 2 号监控片，预期光量下降。光量下降时膜还可以继续长厚。','第三层再次引用 H0。三层只调用两种材料，这里的层号与 Step 编号各有含义。'][j];
   $$('[data-layer]').forEach((b,i)=>b.closest('tr').classList.toggle('now',i===j));
  };
  $$('[data-layer]').forEach((b,i)=>b.onclick=()=>select(i));select(0)
 }
 $$('.prose svg:not(.ic)').forEach(el=>{
    if(el.closest('.engineering'))return;
    el.classList.add('zoomable');el.setAttribute('tabindex','0');el.setAttribute('aria-label','放大示意图');
    const zoom=()=>{const clone=el.cloneNode(true);clone.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));$('#viewer div').replaceChildren(clone);$('#viewer').showModal()};
    el.onclick=zoom;el.onkeydown=e=>{if(e.key==='Enter')zoom()}
 });
}
function calculators(){const $=id=>document.getElementById(id);
const vals=Array.from({length:12},(_,i)=>$('c'+i)),fmt=x=>Number(x.toFixed(4)).toString(),mean=a=>a.reduce((s,x)=>s+x,0)/a.length,span=a=>Math.max(...a)-Math.min(...a);
if($('c0')){
const demos={r:[102,102,102,102,100,100,100,100,98,98,98,98], s:[100,100,100,100,100,100,100,100,100,100,100,92],flat:Array(12).fill(104),clear:Array(12).fill('')};
function calc(){
 const a=vals.map(i=>i.validity.valid&&i.value!==''?i.valueAsNumber:null),v=a.filter(x=>x!==null),n=v.length;
 const m=n?mean(v):0,dev=n?Math.max(...v.map(x=>Math.abs(x-m))):0;
 for(let j=0;j<3;j++){
  let r=a.slice(4*j,4*j+4).filter(x=>x!==null);
  $('avg'+j).textContent=r.length===4?fmt(mean(r)):'—';
  $('ran'+j).textContent=r.length===4?fmt(span(r)):'—';
 }
 for(let i=0;i<12;i++){
  const t=dev>1e-9?(a[i]-m)/dev:0, start=[10,120,116], end=t<0?[52,100,173]:[174,83,17];
  const color=a[i]===null?'#859ca7':'rgb('+start.map((x,j)=>Math.round(x+(end[j]-x)*Math.abs(t))).join(',')+')';
  $('d'+i).querySelector('circle').setAttribute('fill',color);
 }
 if(n!==12){$('status').textContent='已填 '+n+' / 12　·　每圈填齐四点后计算，空白和无效值不计。';$('result').textContent='请输入 0.001 至 99999 nm 范围的厚度，填齐后显示全盘结果。';return}
 const delta=mean(a.slice(8))-mean(a.slice(0,4)),rel=span(v)*100/m;
 $('status').textContent='十二点均值 '+fmt(m)+' nm　·　最小 '+fmt(Math.min(...v))+' nm　·　最大 '+fmt(Math.max(...v))+' nm';
 $('result').textContent='全极差相对均值 '+fmt(rel)+'%　·　半极差相对均值 '+fmt(rel/2)+'%　·　外减内 '+(delta>0?'+':'')+fmt(delta)+' nm';
}
const buttons=[...document.querySelectorAll('button[data-set]')];
function preset(k){buttons.forEach(b=>b.classList.toggle('selected',b.dataset.set===k));if(k)vals.forEach((el,i)=>el.value=demos[k][i]);calc()}
buttons.forEach(b=>b.addEventListener('click',()=>preset(b.dataset.set)));vals.forEach(el=>el.addEventListener('input',()=>preset(null)));preset('r');
}
if($('rate')){
function thick(){let a=$('rate').valueAsNumber,b=$('seconds').valueAsNumber;$('thick').textContent=(a>=0&&b>=0&&Number.isFinite(a*b))?fmt(a*b/10)+' nm':'请输入有效数值'}
['rate','seconds'].forEach(k=>$(k).oninput=thick);thick();
}}

function clearFiles(){startLab.disconnect();for(const value of local.values())URL.revokeObjectURL(value);local.clear()}
$('#pick').onchange=async e=>{
 const chosen=Array.from(e.target.files);e.target.value='';if(!chosen.length)return;
 const entries=[];
 for(const f of chosen){
  const path=f.webkitRelativePath||f.name;
  const idx=files.findIndex(x=>path===x||path.endsWith('/'+x)||(x.startsWith('新柯隆_SHINCRON/')&&x.split('/').pop()===f.name));
  if(idx<0)continue;
  const type=files[idx].endsWith('.pdf')?'application/pdf':files[idx].endsWith('.png')?'image/png':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  entries.push([idx,f.slice(0,f.size,type)]);
 }
 if(!entries.length){alert('没有匹配的文件，请选择解压后的“光驰面板学习包”主文件夹。');return}
 clearFiles();
 const lesson=chosen.find(f=>f.name===startLab.packet);
 if(lesson)try{await startLab.loadPhotos(lesson)}catch{alert('已连接原始资料，面板图片未能读取。')}
 for(const [idx,file]of entries)local.set(idx,URL.createObjectURL(file));render(true)
};
app.addEventListener('click',e=>{if(e.target.closest('[data-pick]'))$('#pick').click();if(e.target.closest('#unbind')){clearFiles();render(true)}});
$('#shut').onclick=()=>$('#viewer').close();
function render(keep=false){
 let [a='home',b='',...tail]=location.hash.slice(1).split('/');
 if(!a)a='home';
 const p=a==='read'&&get(b,tail[0]);
 let title='光驰与新柯隆镀膜实训室',focus=a,html='';
 const decode=t=>{try{return decodeURIComponent(t)}catch{return t}};
 let t=decode([b,...tail].join('/')).slice(0,150);
 const cat=Object.hasOwn(masks,b)?b:'all';
 let n=Number(b);
 if(p){html=reading(p);focus=p.k===5?'courses/5':'courses';title=p.title}
 else if(a==='courses'){html=toc(order.includes(n)?n:0);if(n===5)focus='courses/5';title=n===5?'新柯隆 SHINCRON 专区':'全部课程'}
 else if(a==='start'){html='<section class="lab" id="lab"></section>';title='实机、模拟操作与术语入门';focus='courses/5'}
 else if(a==='practice'){html=practice();title='计算与练习'}
 else if(a==='saved'){html=saved();title='我的学习'}
 else if(a==='library'){html=library();title='资料库'}
 else if(a==='fields'){t=decode(tail.join('/')).slice(0,150);html=fieldSheet(cat,t);title='程序字段对照'}
 else if(a==='search'){html=pagehead('关键词检索','全站搜索','可搜中文、英文缩写或程序字段。')+searchInput(t)+'<div class="tags dark">'+chipHtml()+'</div><div id="results" aria-live="polite"></div>';title='搜索'}
 else if(a==='home')html=home();
 else html=empty('找不到这个页面。<a href="#home">回到首页</a>');
 document.title=title+(a==='home'?'':' · 光驰与新柯隆镀膜实训室');
 if($('#viewer').open)$('#viewer').close();
 app.innerHTML=html;
 if(a==='start')startLab.render($('#lab'),b,decode(tail.join('/')));
 $$('header a').forEach(el=>el.classList.toggle('active',el.hash==='#'+focus));
 if(!keep)window.scrollTo(0,0);
 if(p)track(p);
 if($('#find'))$('#find').onsubmit=e=>{e.preventDefault();go('#search/'+encodeURIComponent($('#query').value.trim()))};
 if(a==='search'){
  showSearch(t);$('#query').oninput=e=>{const q=e.target.value.slice(0,150);showSearch(q);history.replaceState(null,'','#search/'+encodeURIComponent(q))};if(!t)$('#query').focus()
 }
 if(a==='fields'){
  fieldRows(cat,t);$('#fieldq').oninput=e=>{const q=e.target.value.slice(0,150);fieldRows(cat,q);history.replaceState(null,'','#fields/'+cat+'/'+encodeURIComponent(q))}
 }
 if(a==='library')$('#linksq').oninput=e=>{let n=0;$$('.resources a').forEach(x=>{x.hidden=!norm(x.textContent).includes(norm(e.target.value));if(!x.hidden)n++});$('#resnone').hidden=!!n}
}
window.addEventListener('hashchange',()=>render());
window.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.closest('input,textarea')){e.preventDefault();if($('#query'))$('#query').focus();else go('#search')}});
render();

const glyphs={
 search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
 save:'<path d="M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17 6 21Z"/>',
 arrow:'<path d="M4 12H20M14 6L20 12 14 18"/>',
 back:'<path d="M20 12H4M10 6L4 12 10 18"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>',
 tick:'<path d="m4 12 5 5 11-11"/>',
 print:'<path d="M6 8V3H18V8M6 17H3V8H21V17H18M6 14H18V21H6Z M17 11H18"/>',
 book:'<path d="M3 4h6q3 0 3 3 0-3 3-3h6v15h-6q-3 0-3 2 0-2-3-2H3ZM12 7v14"/>',
 lab:'<path d="M9 3h6M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h9"/>',
 folder:'<path d="M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2Z M2 10H22"/>',
 list:'<path d="M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11"/>',
 ext:'<path d="M11 5H4V20H19V13M13 3H21V11M21 3L10 14"/>'
};
function icon(name){return `<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`}
function art(n){
 const drawings=[
 '<path d="M14 53h54M18 53V22a23 13 0 0 1 46 0v31M18 23a23 8 0 0 0 46 0M30 52l11-22 11 22M14 58h54"/><ellipse cx="41" cy="21" rx="23" ry="7" fill="#d1f5eb"/><ellipse cx="41" cy="21" rx="12" ry="3"/><path d="M24 40H12v-9h6M64 35h7v10h-7"/>',
 '<path d="M13 9v47h58M18 38l10-13 11 16 12-24 13 10" /><g fill="#e2e5ff"><circle cx="28" cy="25" r="3"/><circle cx="39" cy="41" r="3"/><circle cx="51" cy="17" r="3"/><circle cx="64" cy="27" r="3"/></g><path opacity=".45" d="M18 46H68M18 13H68" stroke-dasharray="3 4"/>',
 '<rect x="10" y="12" width="60" height="43" rx="4"/><path d="M10 24h60M10 34h60M10 44h60M27 24v31M49 24v31"/><path d="M15 18H36M56 18h8" stroke-width="3"/><path fill="#ffc555" d="M28 35h20v8H28z" stroke="none"/>',
 '<g transform="rotate(-14 40 34)"><ellipse cx="40" cy="34" rx="32" ry="21"/><ellipse cx="40" cy="34" rx="23" ry="14"/><ellipse cx="40" cy="34" rx="12" ry="7"/><path d="M8 34v7a32 21 0 0 0 64 0v-7"/><g fill="currentColor" stroke="none"><circle cx="40" cy="16" r="3"/><circle cx="40" cy="52" r="3"/><circle cx="13" cy="34" r="3"/><circle cx="67" cy="34" r="3"/></g></g>',
 '<rect x="12" y="8" width="56" height="50" rx="5"/><path d="M12 35h56M19 27v-9h15v9zM43 27v-9h16v9zM21 45h15m-15 6h10"/><circle cx="55" cy="46" r="5"/>'
 ];
 return `<svg class="art" viewBox="0 0 80 68" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${n===5?'<ellipse cx="40" cy="15" rx="24" ry="8"/><path d="M16 15v13a24 8 0 0 0 48 0V15M40 10v10M21 39l-5 14m15-12-2 16m11-16v16m9-16 2 16m8-18 5 14M12 59h56"/><ellipse cx="40" cy="28" rx="24" ry="8"/>':drawings[n]}</svg>`
}
function chamber(){
 let ports='',rays='',marks='';
 for(const [r,count,cy]of [[42,9,75],[74,16,81],[106,22,90],[138,28,103]]){
   ports+=`<ellipse cx="245" cy="${cy}" rx="${r}" ry="${r*.28}" fill="none" stroke="#86dfda" stroke-opacity=".22"/>`;
   for(let n=0;n<count;n++){const a=n*2*Math.PI/count,x=245+r*Math.cos(a),y=cy+r*.28*Math.sin(a);ports+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9.2" ry="3.7" fill="url(#lens)" stroke="#99e3e4" stroke-width=".72"/>`}
 }
 for(let i=-6;i<=6;i++)rays+=`<path d="M214 253 L${247+i*21} ${92+Math.abs(i)*3}" stroke="#f8c579" stroke-width=".9" stroke-opacity="${.13+Math.abs(i)*.044}" stroke-dasharray="4 4"/>`;
 for(let i=0;i<48;i++){const a=2*Math.PI*i/48;marks+=`<path d="M${245+181*Math.cos(a)} ${255+51*Math.sin(a)}L${245+187*Math.cos(a)} ${255+53*Math.sin(a)}" stroke="#a6e2e9" opacity=".42"/>`}
 function call(x,y,d,tx,ty,label,dest){
 return `<a href="#read/${dest}"><path d="M${x} ${y} ${d}" stroke="#a0d2d9" fill="none"/><circle cx="${x}" cy="${y}" r="4" stroke="#092d42" stroke-width="2" fill="#78f1d9"/><text x="${tx}" y="${ty}" font-size="14" fill="#dcf4f7">${label} ↗</text></a>`}
 return `<svg class="machine" role="group" aria-label="点击图中标注学习镀膜部件" viewBox="0 0 520 342">
 <defs>
 <linearGradient id="shell"><stop stop-color="#62c2dc" stop-opacity=".29"/><stop offset=".22" stop-color="#367894" stop-opacity=".05"/><stop offset=".7" stop-color="#5bb9d7" stop-opacity=".04"/><stop offset="1" stop-color="#7ce4ef" stop-opacity=".26"/></linearGradient>
 <linearGradient id="belt"><stop stop-color="#37657c"/><stop offset=".23" stop-color="#7abac9"/><stop offset=".6" stop-color="#154560"/><stop offset=".9" stop-color="#428899"/><stop offset="1" stop-color="#143648"/></linearGradient>
 <linearGradient id="lens" x2=".35" y2="1"><stop stop-color="#c8f9f5"/><stop offset=".39" stop-color="#54b9c7"/><stop offset="1" stop-color="#063d56"/></linearGradient>
 <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd190" stop-opacity=".07"/><stop offset="1" stop-color="#ffae40" stop-opacity=".74"/></linearGradient>
 <radialGradient id="fire"><stop stop-color="#fff3ac"/><stop offset=".55" stop-color="#ffb34b"/><stop offset="1" stop-color="#fe9249" stop-opacity="0"/></radialGradient>
 </defs>
 <g fill="none" stroke="#78bbc9" stroke-dasharray="4 5" opacity=".45"><path d="M245 3v332M42 251h401"/><ellipse cx="245" cy="245" rx="185" ry="54"/><ellipse cx="245" cy="99" rx="181" ry="54"/></g>
 <path d="M73 248v16a172 50 0 0 0 344 0v-16" fill="url(#belt)" stroke="#77abc1"/><ellipse cx="245" cy="248" rx="172" ry="49" stroke="#a8d6db" fill="#10374b"/>
 <ellipse cx="245" cy="248" rx="154" ry="42" stroke="#4b8193" fill="#102f44"/>${marks}
 <path d="M73 248v-146a172 53 0 0 1 344 0v146a172 49 0 0 1-344 0" stroke="#7ac7de" stroke-opacity=".6" fill="url(#shell)"/>
 <path d="M211 249L114 105Q240 50 373 107L222 249" fill="url(#beam)"/>${rays}
 <path d="M314 240l-70-117 97-21-13 143" fill="#59d9f5" opacity=".11"/><path d="M316 240l-61-114m68 115l-12-120" stroke="#67e5ff" stroke-dasharray="3 4" opacity=".7"/>
 <path d="M89 102v8a156 45 0 0 0 312 0v-8" fill="url(#belt)" stroke="#8bcada"/>
 <ellipse cx="245" cy="102" rx="156" ry="44" fill="#20546a" stroke="#76c9d4"/><path d="M89 102Q102 41 245 49Q387 41 401 102Q245 28 89 102" fill="#386f80" stroke="#80d1d8"/>${ports}
 <g stroke="#9bd1d9" fill="url(#belt)"><path d="M228 65V24h34v41q-18 11-34 0Z"/><ellipse cx="245" cy="24" rx="17" ry="6"/><ellipse cx="245" cy="68" rx="25" ry="7"/>
 <path d="M172 245v22l42 11 38-10v-23Z"/><path d="M172 245l39-10 41 10-38 11Z" fill="#0a344b"/>
 <path d="M301 232v23q19 13 39 0v-23Z"/><ellipse cx="320.5" cy="232" rx="19.5" ry="6.5" fill="#5fdbe4"/>
 <path d="M87 166l46 11v10l-46-9Z"/><ellipse cx="137" cy="179" rx="12" ry="5" fill="#a3d6cf"/></g>
 <ellipse cx="212" cy="245" rx="33" ry="15" fill="url(#fire)"/><ellipse cx="212" cy="245" rx="14" ry="4" fill="#ffdf90"/>
 ${call(334,75,'L373 34H411',416,39,'伞架','3/10')}${call(138,184,'L80 156H14',13,149,'晶控探头','3/4')}
 ${call(321,233,'L392 207H426',432,212,'离子源','3/16')}${call(213,260,'L161 310H73',75,330,'蒸发源','3/7')}</svg>`
}

function plot(which){
 const labels={5:['光量信号','变化趋势','沉积时间','峰顶附近趋势接近零，光量下降时膜仍可能生长。'],13:['示意分布','理想化分布','基板上的位置','比较同一块基板不同位置的特征波长。'],17:['波动较多','波动较少','沉积时间','对比启动、稳定和收尾阶段。这里将两次过程放在同一张图。']};
 const [a,b,x,note]=labels[which];
 function curve(second){
  const path=Array.from({length:141},(_,i)=>{
    const t=i/140;
    let h=which===5?(second?48-28*Math.sin((t-.48)*6):55+30*Math.cos((t-.48)*6)):which===13?86-(second?20:67)*Math.pow(2*t-1,2):Math.min(1,t*15)*(74+Math.sin(t*58)*(second?.55:5)-(!second&&i%32===0?19:0));
    return (i?'L':'M')+(45+4.12*i).toFixed(1)+' '+(150-h*1.24).toFixed(1);
  }).join('');
  return `<path d="${path}" stroke="${second?'#087e76':'#c55b44'}" fill="none" stroke-width="2.5"/>`;
 }
 return `<figure class="plot"><svg viewBox="0 0 660 200"><path d="M45 17V150H631" stroke="#7b98a5" fill="none"/><path d="M45 50H630M45 90H630M45 125H630" stroke="#dee8ea" stroke-dasharray="4 4"/>${curve(false)}${curve(true)}<text x="55" y="180" fill="#c55b44">● ${a}</text><text x="230" y="180" fill="#087e76">● ${b}</text><text x="490" y="180">${x} →</text></svg><figcaption>原理示意，非论文数据。${note}</figcaption></figure>`
}
function diagram(p){
 const id=p.k+'-'+p.i;
 if(['0-2','3-2','3-12'].includes(id))return `<div class="engineering">${chamber()}</div>`;
 if(p.k===3&&[5,13,17].includes(p.i))return plot(p.i);
 if(p.k===4||['0-7','0-13','0-16','0-17','0-18','1-10','1-11','1-12'].includes(id)){
  const i=p.k===4?p.i:({'0-7':5,'0-13':1,'0-16':2,'0-17':2,'0-18':3,'1-10':5,'1-11':1,'1-12':2})[id];
  const panels=[[],['INTERLOCK','ALARM','ACC / FIL','EMISSION','POSITION','SCAN'],['BEAM','ACC','RF / REF','RFN','MODE','OUTPUT'],['NEUTRALIZER DC','MONITOR','SOURCE DC','ALARM'],['RF POWER','REFLECTED','SAFETY LOCK'],['IL','工件盘','PEG / PSG','POLYCOLD','TMP','MBP / RP'],['设备报警','事件顺序','中断层','产品判定']];
  return `<div class="panel"><small>面板识读　/　栏目示意</small><div>${panels[i].map((x,j)=>`<span><i>${pad(j+1)}</i> ${x}</span>`).join('')}</div></div>`+(p.k===4?'':`<a class="smallLink" href="#read/4/${i}">查看控制柜逐项讲解 ↗</a>`)
 }
 if(id==='3-15')return `<figure class="therm">${[65,79,87,94,104].map((t,j)=>`<div><b>${t} ℃</b><span style="height:${t}px"></span><small>组 ${j+1}</small></div>`).join('')}</figure><small>据 06 第 3 页表 3 绘制。每根柱表示一组试验。</small>`;
 if(id==='3-9'||id==='1-21')return `<div class="eq">中心 483.7 nm　→　张角 20° 三点平均 452.4 nm　→　边中比约 93.53%</div>`;
 const seq={'0-3':'机柜 / 控制器|真空室 / 工件盘|机房 / 泵与冷却','0-8':'腔体|高真空侧 TMP|前级系统|排气','0-9':'腔内水汽|低温捕集面|抽气负荷变化','0-12':'灯丝发射电子|加速与偏转|料面受热|膜料蒸发','0-15':'进气|射频放电|引出离子束|中和','0-19':'沉积质量|晶片频率变化|换算厚度','0-21':'选波长范围|辨认 R 或 T|对照上下限','0-23':'脱膜 / 界面分离|膜裂 / 出现裂纹|发雾 / 散射增加','3-3':'光控　Optical|监控波长　700 nm|晶控目标栏　1.500 kÅ','3-4':'当前显示　0.407 kÅ|瞬时　8.5 Å/s|目标　8.0 Å/s','3-6':'HOM2-L 投光|监控片或工件|接收与分光|处理信号','3-7':'Step 1|过渡 15 s|保持 20 s|下一段','3-14':'Dome Heater　1|Moniter Heater　1|程序号，非温度','3-16':'电压 / V|电流 / mA|E/b / %|流量 / sccm','3-18':'基片 COC|黏结层 ZrO₂|过渡层 L5|上层 Ti₃O₅'};
 if(seq[id])return '<div class="flow">'+seq[id].split('|').map(s=>'<span>'+s+'</span>').join('<i>→</i>')+'</div>';
 return ''
}

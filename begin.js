/* Public teaching aids. No manufacturer screenshots or factory photos in this file. */
window.startLab=(()=>{
'use strict';
const links={
 "mic": "https://www.alinc.com.tw/products_detail/21",
 "dome": "https://klc.com.tw/archives/21",
 "ntc": "https://www.youtube.com/watch?v=o30KxmAf1cs",
 "ntcweb": "https://www.jdzj.com/zhenkongdumoji/1-6136956.html",
 "stc": "https://www.youtube.com/watch?v=CWC8i3-prZ0",
 "optics": "https://www.bilibili.com/video/BV1AA41137t6/",
 "coating": "https://www.bilibili.com/video/BV1rN4y187kN/",
 "training": "https://www.bilibili.com/video/BV1pZ421M7Td/",
 "otfc": "https://www.bilibili.com/video/BV12M411T7DX/",
 "zju": "https://physics.zju.edu.cn/_upload/article/files/19/99/79717cf7491f97f61bed2449aa4f/bc79a164-7906-41c7-861c-1f58efa0f9e3.pdf",
 "pku": "https://cryoem.pku.edu.cn/docs/2024-04/26bd585a86de4fc3a6a8d34e482fbf80.pdf"
};
const site='https://mnijc19-netizen.github.io/coating-lab/';
const packet='00_先看实机与读屏.html';
const packed=document.getElementById('lessonPhotos');
const offline=!!packed;
let photos=offline?JSON.parse(packed.textContent):{};
const tabs=[['','实机与视频'],['screen','点图识屏'],['sim','模拟按键'],['words','术语入门']];
const groups=['装片与真空','膜料与程序','看懂读数','离子源面板','下机与测试'];
// Term | lettering and aliases | plain language | comparison
const words=[
[
['基片','Substrate · 工件、镜片','要在表面镀膜的那件东西。','装在伞架孔位里。别把它和用来观察镀膜过程的监控片混在一起。'],
['治具','Holder · 夹具','固定镜片、限定露出区域的工具。','看接触边和开孔，夹住的地方可能被遮住。'],
['伞架','Dome · 伞盘、锅','腔内上方安装一批治具的架子，常见圆拱形。','看架上有几圈孔。行星结构还可能带独立旋转的小盘。'],
['圈层','Ring · 内圈、中圈、外圈','按离旋转中心的远近给伞架上的位置分组。','同一层膜能覆盖很多圈。圈号从哪边算，要看本厂盘位图。'],
['真空室','Chamber · 腔体、炉子','关门后能抽气、给镀膜提供环境的空间。','视频里先找门、密封边、上面的伞架和下面的源区。'],
['粗抽与高抽','Roughing / High vacuum','粗抽先带走大量气体，高真空抽气系统再把压力降得更低。','不同泵组的切换条件不同。先看界面的阶段提示和压力单位。'],
['真空计','Gauge · 真空规、规管','用来测腔内压力。','同一种单位下，绝对压力数值越小，真空程度越高。看清规管名称和量程。'],
['真空压力','Pa · 帕、E、科学计数法','2.0E−3 Pa 就是 0.002 Pa。','2.0E−4 Pa 比它小十倍。两个表若分别为 Pa 和 Torr，不能直接比较数字。'],
['放气','Vent · 复压','往真空室引入气体，让压力回升。','与镀膜中少量通入工艺气体的用途不同。'],
['联锁','Interlock · INTLK','设备对某个动作所需条件的检查。','读提示里写的是哪个条件。灯的亮灭含义按对应机型核对，切勿旁路。']
],[
['膜料','Material · 蒸发料','最终在工件表面形成薄膜的材料来源。','例如 SiO₂ 和 TiO₂ 常用于低、高折射率层。光学设计和工艺版本决定用哪种。'],
['膜系','Stack · 膜层结构','不同材料按一定顺序与厚度叠起来。','两款产品即使用同样两种料，目标光谱和各层厚度也可以不同。'],
['配方','Recipe · Program、镀膜程序','把膜层设计落实成设备能执行的步骤、条件和目标。','核对产品、面别、机台、版本。只看文件名容易把试验版认成量产版。'],
['层与步','Layer / Step · 一步、两步、工步','层是膜系里的一层。步是程序安排的一段动作。','例如同一层可先预熔、再沉积。看到 Step 2，先核对层号、页签和结束条件，再判断有没有换层。'],
['坩埚与穴位','Crucible / Pocket · 料穴','坩埚是装料的容器。多穴设备还会给每个位置编号。','穴号本身不代表材料名称，必须看该机装料记录。'],
['阻蒸','Resistance evaporation · 电阻蒸发、舟','电流使电阻加热体发热，把膜料加热到蒸发。','图里找舟或丝状加热体。与离子源的中和灯丝用途不同。'],
['电子束蒸发','EB · E-beam、电子枪','电子束把能量集中送到膜料表面，使它蒸发。','电子束作用在料上，离子辅助则常关注正长膜的工件表面。'],
['挡板','Shutter · 快门','通过遮挡或放开蒸发路径，控制什么时候开始、结束沉积。','在有些工步里，源已工作，工件仍被挡住。'],
['修正板','Mask · 校正板、均匀板','让不同位置接收到的蒸发量有所变化，帮助改善厚度分布。','看内、中、外圈测量结果。它跟负责开关的挡板作用不同。'],
['温差','ΔT · ℃、温度差','在约定时刻比较两个测点的温度。','比较前记清测点和时刻。加热器设定温度、传感器读数与镜片温度可能不同。']
],[
['设定与实际','SP / PV · SV、SET、反馈值','设定是希望达到的目标，实际是当前反馈。','同名字段出现两次时，看 Setting 和 Indicate。相同单位也可能一个可设、一个只读。'],
['膜厚','Thickness · nm、纳米、Å','薄膜有多厚。1 nm 等于 10 Å。','晶控显示的是按模型换算的厚度。要判断镜片实际厚度，还要看标定和成品验证。'],
['速率','Rate · Å/s、nm/s','每秒沉积多厚。','稳定在 2 Å/s 持续 30 秒，理想累计为 60 Å，也就是 6 nm。'],
['晶控','QCM · 石英晶振、晶体膜厚计','晶片上沉积的质量变化会改变振动频率，仪器据此估算速率和厚度。','晶片和工件的位置不同。换算还涉及材料密度、位置修正等。'],
['光控','Optical monitor · 光学膜厚仪','跟踪透射光或反射光的变化，辅助判断这一层何时结束。','先确认光路测的是监控片还是工件，再看信号与目标。'],
['卤素灯','Halogen · 光源灯','出现在光控光路中时，给测量提供光。','有些设备也用卤素灯加热。看它连着光纤、探测器还是加热控制回路。'],
['监控片','Witness glass · 见证片、监视片','随炉放置、供测量或观察镀膜过程的片子。','它能否代表产品，取决于材料、位置、角度和标定关系。'],
['工艺气体','Ar / O₂ · 氩气、氧气','Ar 是氩气，O₂ 是氧气。根据工艺用于放电、反应等。','先看气路名字。离子源气体和腔内其他气路可能分开控制。'],
['质量流量控制器','MFC · sccm','用来控制气体流量。sccm 表示按标准状态折算的立方厘米每分钟。','流量和腔压是两件事，压力还与抽气等因素有关。']
],[
['离子辅助','IAD / IB · 离子源、离子束','用离子束作用于表面，可能用于清洁或辅助成膜。','先看当前工步要求。离子源电流不能读作镀膜速率。'],
['加速器','ACC · Acc voltage / current','新柯隆这块屏上的 ACC 显示加速电源的电压、电流。','看后面的 V 或 mA。屏幕 ①② 是设定，④⑤ 是显示。'],
['抑制极','SUP · Suppressor','离子源里用于抑制电子回流的电极。','本例 ③ 为电压设定，⑥⑦ 为电压和电流显示。'],
['射频功率','RF · FWD、REF、Forward、Reflect','FWD 表示送出去的射频功率，REF 表示反射回来的部分。','两者单位都是 W。看屏幕 ⑧⑨，别把 REF 当成镜片反射率。'],
['中和器','NT · Neutralizer','提供电子，帮助减小离子束引起的电荷积累。','第二页 BIAS、FIL 都属于中和器相关读数。'],
['偏置电流','BIAS · NT bias current','本例中和器的偏置电流，以 mA 显示。','⑫ 是设定，⑯ 是显示。别把同为 mA 的 ACC 电流抄过来。'],
['灯丝','FIL · Filament','本例指中和器里的发射灯丝。','一行有电压 V 和电流 A。它与光控里的卤素灯分属不同系统。'],
['电压、电流、功率','V / A / mA / W · 伏、安、毫安、瓦','V 是电压，A 和 mA 是电流，W 是功率。','1 A 等于 1000 mA。抄数时把设备、字段、数值、单位写在一起。'],
['监控与报警','MONITOR / ALARM · CONTROL','MONITOR 看当前值，ALARM 看异常类别。CONTROL 表示选配控制器的操作是否有效。','这款选配控制器在自动模式下仍能监看。看到报警先保留画面和工步记录。']
],[
['入射角','AOI · 角度、法线','光学测试里常指入射光线与样品表面法线之间的夹角。','0° 通常是垂直照射。测试角与膜料飞到不同圈层时的入射角要分开记。'],
['光谱','Spectrum · 波长、nm','按波长画出透射或反射随之变化的曲线。','横轴 550 nm 说的是光的波长。膜厚也用 nm，含义不同。'],
['透过率和反射率','T / R · 透射、反射、%','通过样品和被反射的光各占入射光多少。','对比时要统一波长、角度、偏振和面别。有吸收或散射时两者之和未必等于 100%。'],
['减反膜','AR · Anti-reflection、增透膜','为降低指定条件下的反射而设计的膜。','先看目标波段和测试角度。气路里的 Ar 是氩气。'],
['均匀性','Uniformity · 圈差、极差','比较同炉不同位置的结果有多接近。','内、中、外圈为 98、100、102 nm，最大减最小为 4 nm。百分比要注明采用的公式。'],
['首件与试镀','First article · 打样、试炉','工程师先用受控试验验证工艺，再按规定检查首件。','可排专用试验机或获准的生产机时段。跨机转移需重新确认，设备归属视工厂安排。'],
['工艺改善','DOE · 对照试验、复验','先说清要改善的问题，再固定对照条件，比较试验结果。','例如外圈持续偏薄，先复测同位置，区分测量偏差和位置差，按批准方案试验，再验证多炉的一致性。']
]];

const field=[
 ['加速电压','ACC · V','目标电压。要看当前输出，请对照 04。',71,196],
 ['加速电流','ACC · mA','目标电流。要看当前电流，请对照 05。',71,253],
 ['抑制电压','SUP · V','抑制电源的目标电压，实际值在 06。',73,309],
 ['加速电压','ACC · V','加速电源的输出电压。和 01 是一对。',216,491],
 ['加速电流','ACC · mA','加速电源的输出电流。读值时别抄成 02 的目标。',218,551],
 ['抑制电压','SUP · V','抑制电源显示的电压。对照 03。',375,492],
 ['抑制电流','SUP · mA','抑制电源显示的电流。注意与 05 的电源名称不同。',376,551],
 ['射频入射功率','RF Forward · W','送出的功率。在选配控制器上缩写为 FWD。',66,491],
 ['射频反射功率','RF Reflect · W','返回的功率。在选配控制器上找 REF，单位是瓦。',68,551],
 ['离子束开关','IB · ON SW','实机上的动作指令。这里点一下只读解释。',69,126],
 ['联锁状态','Interlock','显示与该装置相关的条件状态。需要以对应设备说明为准。',169,141],
 ['偏置电流','NT BIAS · mA','中和器的目标电流。读实际值要找 16。',73,365],
 ['灯丝电流','NT FIL · A','中和器的灯丝电流。这里是安，不是毫安。',574,550],
 ['灯丝电压','NT FIL · V','中和器的灯丝电压。和 13 显示的是同一组件的不同量。',574,491],
 ['灯丝选择','NT Fil1 / Fil2','用于区分两根中和灯丝。与膜层编号无关。',505,373],
 ['偏置电流','NT BIAS · mA','当前偏置电流。与 12 的目标配对。',574,609],
 ['氧气流量','O₂ · sccm','离子源氧气目标流量。读反馈看 21。',554,135],
 ['氩气流量','Ar · sccm','离子源氩气目标流量。读反馈看 22。',554,201],
 ['氧气开关','IB MFC O₂','控制离子源的氧气导入。读流量请找 21。',500,135],
 ['氩气开关','IB MFC Ar','控制离子源的氩气导入。读流量请找 22。',501,201],
 ['氧气流量','MFC O₂ · sccm','氧气流量显示。17 是目标，19 是开关，21 才是反馈。',143,598],
 ['氩气流量','MFC Ar · sccm','氩气流量显示。18 是目标，20 是开关，22 才是反馈。',143,630],
 ['加速电压容差','Tolerance · %','关联 01 和 04。这里表示容许偏差，单位不是 V。',277,194],
 ['加速电流容差','Tolerance · %','关联 02 和 05。这里只认字段，不给生产限值。',277,253],
 ['偏置电流容差','Tolerance · %','关联 12 和 16。这项针对中和器。',277,366],
 ['进气容差','Tolerance · %','针对离子源气体导入的容许偏差。别读成流量。',556,283]
];
const zones=[['设定 · Setting',[1,2,3,12,17,18]],['动作与状态',[10,11,15,19,20]],['显示 · Indicate',[4,5,6,7,8,9,13,14,16,21,22]],['容差 · Tolerance',[23,24,25,26]]];
const href=(section='')=>'#start'+(section?'/'+section:'');
const to=(section,text)=>`<a href="${href(section)}">${text} →</a>`;
const course=(path,label)=>`<a href="${offline?site:''}#${path}">${label} →</a>`;
const out=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`;
const jump=(k,t,label)=>out(links[k]+(links[k].includes('bilibili')?'?t='+t:'&amp;t='+t+'s'),String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')+'　'+label);
const pdf=(k,p,label)=>out(links[k]+'#page='+p,'第 '+p+' 页　'+label);
const box=(tag,title,note,btns)=>`<section class="labcard"><small>${tag}</small><h3>${title}</h3><p>${note}</p><div class="lablinks">${btns}</div></section>`;
const row=(...content)=>`<div class="labgrid">${content.join('')}</div>`;
const digit=i=>String(i).padStart(2,'0');
const shots=[['panel','选配控制器','101','上方是显示区，右侧是指示灯。下方从左到右找 ↑、↓、SEL 和 ENT。'],['menu','主菜单','105','1.MONITOR 用来看读数。4.ALARM 用来看异常类别。'],['mon1','监控第一页','105','最下一行数据，FWD 后是入射功率，REF 后是反射功率。两个值都以 W 表示。'],['mon2','监控第二页','105','看第一行 BIAS，再看第二行 FIL。灯丝一行有两个数，左边是电压，右边是电流。']];
function gallery(){
 return `<section class="labcard labgallery"><div id="actual"></div><div><small>新柯隆　/　NIS-120-B2 中文手册</small><h2>先认一块真面板</h2><div class="labchoices">${shots.map(([,t],i)=>`<button data-slide="${i}">${t}</button>`).join('')}</div><div id="caption" aria-live="polite"></div><div class="lablinks">${to('screen','认触屏 26 项')}${to('sim','练翻页')}</div></div></section>`
}
function videos(){
 return `${photos.panel?gallery():''}
 <h2>跟着现场镜头看</h2>
 ${box('先看这段　/　哔哩哔哩 · 科研丘丘丘 · 40 分 17 秒','电子束蒸发镀膜 · 真人设备培训','想看人怎么操作，先跳到 19:44 和 29:49。前一处找手控盒、触屏和指针表，后一处看手指对应的面板分区。视频是实验室设备培训，未确认机型与车间相同。部分清晰度可能需要登录。',jump('training',24,'机身与舱门')+jump('training',218,'腔内近景')+jump('training',508,'管线与配套设备')+jump('training',1184,'手控盒与仪表')+jump('training',1789,'实体按键近景')+jump('training',2079,'控制柜讲解'))}
 ${row(
 box('01　/　哔哩哔哩 · 纳宏光电','看操作员点屏，再看腔体','先认左边的小屏和右边的大屏。末尾暂停，找一下拱形伞架。片段较短，画面无法确认按键含义或机型。',jump('coating',7,'人员操作触屏')+jump('coating',17,'腔体与伞架')),
 box('02　/　哔哩哔哩 · Thorlabs','治具上怎么放镜片？','看带孔的圆盘如何装入大环，再看人员在腔内取放工件。对照上一个视频，找不同的装夹结构。',jump('optics',77,'治具近景')+jump('optics',97,'门旁控制柜')+jump('optics',116,'腔内取放')),
 box('03　/　新柯隆 · NTC-780','认整机正面、侧后方和腔内','二手设备展示。图集往下翻，第一张看整机，第三张看腔底，第四张看上方。视频在 YouTube。',out(links.ntcweb,'国内实拍图集')+jump('ntc',7,'看机身')+jump('ntc',21,'看管路')),
 box('04　/　光驰 · OTFC-1550','从舱门绕到机身侧面','哔哩哔哩上的旧机展示。用门和管线定位设备的正面与侧面，不能从软管颜色判断用途。',jump('otfc',2,'蓝色舱门')+jump('otfc',11,'侧面管线')))}
 <details class="labmore"><summary>再看新柯隆 MIC 外观、伞架结构和中文开门讲解</summary>
 ${row(box('设备与配件图','MIC-1350-DSN-L 与几种伞架','产品页用来认外形。伞架供应商的图展示不同结构，不代表这台 MIC 采用其中某一款。',out(links.mic,'MIC 产品图')+out(links.dome,'圆孔与多边形孔')),
 box('YouTube · STC 中文现场','开门后，先抬头看哪里？','看人员指向的上方装片区，再看腔体下方的空间。这段没有确认是新柯隆机型。',jump('stc',20,'门和腔内')+jump('stc',33,'看上方孔位'))) }</details>
 <h2>边看图，边学一炉的顺序</h2>
 <div class="labflow">${[['装片','看孔位、圈号和面别'],['抽气','认 Pa 和压力趋势'],['镀膜','核对层、步、料和速率'],['复压取片','保留原来的位置对应'],['测量','按圈比较光谱和膜厚']].map(([t,b],i)=>`<div><small>${digit(i+1)}</small><b>${t}</b>${b}</div>`).join('')}</div>
 <p>下面是学校实验室的真实操作图。用来看界面布局、夹具和测量位置。它们的样品、设备与生产线不同，操作顺序和参数以本机培训为准。</p>
 ${row(
 box('浙江大学 · 5 页','PVD200 电子束镀膜仪','从设备开始，对照屏幕和实物图，找出样品装在哪儿。',pdf('zju',1,'设备')+pdf('zju',2,'界面')+pdf('zju',3,'装样')),
 box('北京大学 · 11 页','ACE600 高真空镀膜仪','冷冻电镜样品制备设备。重点看图标区、样品台和过程显示。',pdf('pku',5,'触屏图标')+pdf('pku',7,'样品台')+pdf('pku',9,'过程显示')))}
 <p class="labnote">视频和高校原文在新窗口打开。播放器如未自动定位，按链接上的分秒拖动。PDF 页码按阅读器计。${offline?'配套的“实操对照_其他设备”文件夹内也有这两本 PDF。':''}</p>`;
}
function screen(){
 return `<h2>同样是 mA，该抄哪一个？</h2><p>先点 02，再点 05。看看哪一格是目标，哪一格是设备的实际反馈。再试着找出氧气的流量反馈。</p>
 <div class="labsplit"><div>
 ${photos.hmi?`<div class="labmap"><img src="${photos.hmi}" width="870" height="683" alt="新柯隆手册第 36 页触摸屏原图，上方设置，下方显示">${field.map(([t,,,x,y],i)=>`<button data-f="${i+1}" aria-label="${i+1} ${t}" style="left:${100*x/870}%;top:${100*y/683}%"></button>`).join('')}</div><p>点原图里的红色编号。小屏幕也可以用下方大按钮。</p>`:''}
 <div class="labcard"><small>${photos.hmi?'文字索引':'按功能重排的教学图'}　/　编号对应手册第 36 页</small>
 ${zones.map(([title,ids])=>`<div class="labzone"><strong>${title}</strong><div>${ids.map(i=>`<button data-f="${i}"><b>${digit(i)}</b> ${field[i-1][0]}</button>`).join('')}</div></div>`).join('')}</div></div>
 <div class="labcard labdetail" aria-live="polite" id="explain"></div></div>
 <p class="labnote">新柯隆 NIS-120-B2 中文说明书第 36–38 页。各台触摸屏布局可能不同。这里所有按钮只显示解释。</p>`;
}
function explain(host,i){
 const [name,en,description]=field[i-1];
 const pairs=[[1,4,23],[2,5,24],[3,6,7],[8,9],[10,11],[12,16,25],[13,14,15],[17,19,21,26],[18,20,22,26]];
 const rel=[...new Set(pairs.filter(x=>x.includes(i)).flat())].filter(n=>n!==i);
 const zone=n=>zones.find(([,list])=>list.includes(n))[0].split(' ')[0];
 host.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.f===i));
 host.querySelector('#explain').innerHTML=`<small>${digit(i)}　/　${zone(i)}</small><h2>${name}</h2><strong>${en}</strong><p>${description}</p><div class="labchoices">${rel.map(n=>`<button data-f="${n}">对照 ${digit(n)} · ${zone(n)}</button>`).join('')}</div><div class="lablinks">${to('sim','试试监控菜单')}${course('read/5/4','读完整对照表')}</div>`;
}

function simulator(){
 return `<h2>在绿屏上找读数</h2><p>新柯隆离子源选配控制器 · 按照说明书第 101、102、105、110 页编排。网页把组合键拆成两次点击，只练监看，不连接设备。数字均为练习值。</p>
 <div class="labsplit">
 <div><div class="labrack">
 <div class="labplate"><span>NIS-120　/　MONITOR</span><span>离线模拟</span></div>
 <div class="labdisplay" id="lcd" aria-live="polite"></div>
 <div class="labkeys">${[['up','↑','上移'],['down','↓','下移'],['sel','SEL','选择'],['enter','ENT','确认']].map(([k,v,n])=>`<button data-key="${k}">${v}<small>${n}</small></button>`).join('')}</div></div>
 <p id="labhelp" role="status"></p><div class="lablinks"><button data-key="restart">重新练习</button>${to('words','查缩写')}</div></div>
 <section class="labcard labquiz"><small id="progress"></small><h2 id="qtitle"></h2><p id="qtip"></p><div class="labchoices" id="answers"></div><p role="status" id="feedback"></p></section>
 </div>
 <details class="labmore"><summary>CONTROL 灯灭了，还能看参数吗？</summary><p>按这款选配控制器手册，在自动工作模式下，本地控制指令无效，CONTROL 灯熄灭，监控读数仍可查看。这里保留菜单位置，未模拟运行、参数写入、维修和复位。</p></details>`;
}
function wireSim(host){
 const q=id=>host.querySelector('#'+id);
 const quiz=[
 ['m1','RF 反射功率是多少？','先用 ENT 进入 1.MONITOR。找 REF 后面带 W 的数字。',['218 W','7 W','186 mA'],1,'REF 为反射功率，FWD 为入射功率，ACC 后的 mA 是电流。'],
 ['m2','中和器偏置电流是多少？','光标在 NEXT 上，按 ENT 翻到第二页。找 BIAS。',['16 A','21 V','345 mA'],2,'BIAS 看 mA。FIL 同时显示电压 V 和电流 A。'],
 ['m2','同一页的灯丝电压是多少？','留在第二页找 FIL，先看单位再读数字。',['21 V','16 A','345 mA'],0,'FIL 行的 V 表示电压，A 表示电流。'],
 ['alarm','报警属于哪个系统？','选 MENU 回主菜单，移到 4.ALARM，再按 ENT。这里仅练识别类别。',['加速电源','射频电源','灯丝电源'],1,'RF 表示射频电源。保留原始报警、时间、当前工步，按厂内流程报告。']
 ];
 let page='menu',index=0,sel=false,step=0;
 const options=()=>page==='menu'?['1.MONITOR','2.OPERATE','3.PARAMETER','4.ALARM','5.SERVICE']:page==='alarm'?['MENU']:['MENU','NEXT'];
 function draw(message=''){
  const optionsNow=options();
  const select=i=>`<button data-line="${i}" aria-pressed="${index===i}">${index===i?'▶':'　'}${optionsNow[i]}</button>`;
  const body=page==='menu'?`<div>MENU</div><div class="labmenu">${[0,3,1,4,2].map(select).join('')}</div>`:
   (page==='m1'?'ACC　0620V　 186mA\nSUP　0240V　 012mA\nFWD　218W　REF 007W':page==='m2'?'BIAS_CURRENT 0345mA\nFIL　 21V　　　16A\n　':'4.ALARM\nRF ALARM\n　')+`<div class="labnext">${optionsNow.map((_,i)=>select(i)).join('')}</div>`;
  q('lcd').innerHTML=body;
  host.querySelector('[data-key="sel"]').setAttribute('aria-pressed',sel);
  q('labhelp').textContent=message||(sel?'已按 SEL。再点 ↑ 或 ↓ 移动一次光标。':'点绿屏上的菜单项可直接选中，也可依次点 SEL 和方向键。按 ENT 确认。');
  q('progress').textContent=`已完成 ${step} / ${quiz.length}`;
  const task=quiz[step];
  q('qtitle').textContent=task?task[1]:'练完了！';
  q('qtip').textContent=task?task[2]:'现在试着用“页名、字段、读数、单位”完整复述每个结果，再去触屏上找同名字段。';
  q('answers').innerHTML=task?task[3].map((v,i)=>`<button data-answer="${i}">${v}</button>`).join(''):to('screen','点图复习');
 }
 function press(k){
  const o=options();
  if(k==='restart'){step=0;page='menu';index=0;sel=false;q('feedback').textContent=''}
  if(k==='sel')sel=!sel;
  if(k==='up'||k==='down'){
   if(!sel)return draw('先点 SEL，再点 ↑ 或 ↓。也可以直接点屏幕里的选项。');
   index=(index+(k==='up'?-1:1)+o.length)%o.length;sel=false;
  }
  if(k==='enter'){
   sel=false;
   if(page==='menu'){
    if(![0,3].includes(index))return draw('这个位置只用来认菜单。练习开放 1.MONITOR 和 4.ALARM。');
    page=index===0?'m1':'alarm';
   }else page=index===0?'menu':page==='m1'?'m2':'m1';
   index=page.startsWith('m')?1:0;
  }
  draw()
 }
 host.querySelector('.labsplit').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.key)press(d.key);
  if(d.line!==undefined){index=+d.line;sel=false;draw('光标已移动。按 ENT 确认。')}
  if(d.answer!==undefined){
   const a=quiz[step];
   if(page!==a[0])q('feedback').textContent='还没到对应画面，先按提示找到这一页。';
   else if(+d.answer!==a[4])q('feedback').textContent='再看一次字段和单位。'+a[5];
   else{step++;draw();q('feedback').textContent='上一题答对了。'+a[5]}
  }
 };
 draw()
}
const norm=s=>s.toLowerCase().replace(/[\s._-]/g,'').replaceAll('₂','2').replaceAll('μ','u');
const firstWords=['真空室','伞架','圈层','膜料','层与步','设定与实际','膜厚','速率','光控','均匀性'];
function matches(list,t){return list.filter(w=>norm(w.join(' ')).includes(norm(t)))}
function dictionary(){
 return `<h2>先记十个常用词</h2><p>按一炉的先后顺序学。也可以直接输入屏幕上的英文，或切换到“全部”查 ${words.flat().length} 个词条。</p>
 <input type="search" id="labquery" maxlength="80" aria-label="查镀膜术语" placeholder="搜中文、缩写或单位，例如 伞架、REF、sccm">
 <div class="labchoices">${['先学十个','全部',...groups].map((v,i)=>`<button data-group="${i-2}">${v}</button>`).join('')}</div>
 <p id="labcount" aria-live="polite"></p><div class="labgrid" id="labwords"></div><div class="lablinks">${to('screen','去认面板')}${course('fields','查光驰程序字段')}${course('read/3/11','练习圈层数据')}</div>`
}
function wireDict(host,query){
 const input=host.querySelector('#labquery');
 input.value=query.slice(0,80);
 function show(i){
  const list=i===-2?firstWords.map(k=>words.flat().find(w=>w[0]===k)):i===-1?words.flat():words[i];
  const subset=matches(list,input.value);
  host.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',i===+b.dataset.group));
  host.querySelector('#labcount').textContent=subset.length?'共 '+subset.length+' 个词条':'没搜到。试试更短的词，如“电流”“ACC”或“膜厚”。';
  host.querySelector('#labwords').innerHTML=subset.map(([term,en,what,tips])=>`<section class="labcard"><h3>${term}</h3><small>${en}</small><p>${what}</p><div class="labhint">${tips}</div></section>`).join('');
 }
 input.oninput=()=>show(input.value.trim()?-1:-2);
 host.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{input.value='';show(+b.dataset.group)});
 show(query?-1:-2)
}
function wireGallery(host){
 const select=i=>{
  const [id,t,pg,v]=shots[i];
  host.querySelector('#actual').innerHTML=`<img src="${photos[id]}" alt="${t}原图">`;
  host.querySelector('#caption').innerHTML=`<p><b>第 ${pg} 页　${t}</b></p><p>${v}</p>`;
  host.querySelectorAll('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.slide===i));
 };
 host.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>select(+b.dataset.slide));
 select(0);
}
async function loadPhotos(file){
 if(!file||file.size>5000000)throw Error('请选择本地实拍课');
 const raw=(await file.text()).split('<script id="lessonPhotos" type="application/json">')[1]?.split('<\/script>')[0];
 const data=JSON.parse(raw);
 const items=['hmi','panel','menu','mon1','mon2'].map(k=>[k,data[k]]);
 if(!items.every(([,s])=>typeof s==='string'&&/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/=]+$/.test(s)))throw Error('图片数据无效');
 photos=Object.fromEntries(items)
}
function render(host,tab='',query=''){
 const view=tab==='screen'?screen:tab==='sim'?simulator:tab==='words'?dictionary:videos;
 const load=offline?'':photos.panel?'<button id="labclear">断开本机原图 ×</button>':`<label>加载本机面板照片<input type="file" accept=".html" id="labfile"></label>`;
 host.innerHTML=`<div class="labhead"><div><small>镀膜入门　/　OPTORUN　+　SHINCRON</small><h1>看实机，学读屏</h1></div>${offline?out(site+'#courses/5','回到在线课程'):course('courses/5','新柯隆课程')}</div>
 <div class="labtabs">${tabs.map(([k,t],i)=>`<a href="${href(k)}" ${tab===k?'aria-current="page"':''}><small>${digit(i+1)}</small>${t}</a>`).join('')}</div>
 ${load&&tab!=='words'&&tab!=='sim'?`<div class="labattach">${load}<span role="status">${photos.panel?'原图只在本机显示。':'桌面学习包 → 新柯隆_SHINCRON → '+packet+'。也可直接双击该文件。'}</span></div>`:''}
 ${view()}
 <div class="labtail">${to('','看实机')}${to('screen','点图识屏')}${to('sim','练按键')}${to('words','查术语')}</div>`;
 const picker=host.querySelector('#labfile'),clear=host.querySelector('#labclear');
 if(picker)picker.onchange=async()=>{
  if(!picker.files.length)return;
  try{await loadPhotos(picker.files[0]);if(picker.isConnected)render(host,tab)}
  catch{picker.value='';host.querySelector('.labattach span').textContent='无法读取图片，请选取“'+packet+'”。'}
 };
 if(clear)clear.onclick=()=>{photos={};render(host,tab)};
 host.onclick=null;
 if(view===screen){
  explain(host,2);
  host.onclick=e=>{
   const b=e.target.closest('[data-f]');if(!b)return;
   explain(host,+b.dataset.f);
   const area=host.querySelector('#explain');
   if(area.getBoundingClientRect().top>innerHeight-180||area.getBoundingClientRect().top<70)area.scrollIntoView({block:'center'})
  }
 }else if(view===simulator)wireSim(host);
 else if(view===dictionary)wireDict(host,query);
 else if(photos.panel)wireGallery(host);
}
return {render,hasTerm:q=>matches(words.flat(),q).length,packet,loadPhotos,disconnect:()=>{photos={}}};
})();

/* FLORA v2 — «Партия № 047» */
(()=>{
const {$,$$,reduce,fine}=Kit;Kit.hold=!reduce;
const rsd=n=>Math.round(n).toLocaleString('ru-RU')+' RSD';
const toast=(t)=>{const el=$('#toast');el.textContent=t;el.classList.add('op');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('op'),2200)};

/* ── упаковки ── */
function pkg(sh,col,bg,sub){const L=(y)=>`<rect x="34" y="${y}" width="52" height="46" rx="6" fill="#FBF7F2"/><text x="60" y="${y+20}" text-anchor="middle" font-family="Tenor Sans" font-size="13" fill="#231B33">flora</text><text x="60" y="${y+35}" text-anchor="middle" font-family="Golos Text" font-size="7" letter-spacing="1" fill="#7A7088">${sub||'№ 047'}</text>`;
  if(sh==='bottle')return `<svg viewBox="0 0 120 200" aria-hidden="true"><rect x="47" y="4" width="26" height="40" rx="12" fill="#231B33"/><rect x="43" y="40" width="34" height="16" rx="3" fill="#D9B46A"/><rect x="24" y="54" width="72" height="140" rx="20" fill="${col}"/><rect x="31" y="66" width="7" height="110" rx="3.5" fill="#fff" opacity=".35"/>${L(104)}</svg>`;
  if(sh==='jar')return `<svg viewBox="0 0 120 200" aria-hidden="true"><rect x="16" y="76" width="88" height="30" rx="9" fill="#231B33"/><rect x="10" y="100" width="100" height="94" rx="24" fill="${col}"/><rect x="18" y="112" width="7" height="64" rx="3.5" fill="#fff" opacity=".35"/>${L(124)}</svg>`;
  if(sh==='tube')return `<svg viewBox="0 0 120 200" aria-hidden="true"><rect x="26" y="4" width="68" height="12" rx="3" fill="${col}" opacity=".7"/><path d="M28 14H92L83 168H37Z" fill="${col}"/><path d="M34 22 40 150" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/><rect x="38" y="166" width="44" height="30" rx="6" fill="#231B33"/>${L(70)}</svg>`;
  return `<svg viewBox="0 0 120 200" aria-hidden="true"><rect x="8" y="84" width="104" height="110" rx="12" fill="${col}"/><rect x="4" y="70" width="112" height="28" rx="9" fill="${col}"/><rect x="4" y="94" width="112" height="4" fill="#000" opacity=".18"/><rect x="54" y="70" width="12" height="124" fill="${bg}"/><path d="M60 70C44 46 26 56 40 68ZM60 70C76 46 94 56 80 68Z" fill="${bg}" stroke="${bg}" stroke-width="4" stroke-linejoin="round"/><text x="34" y="150" text-anchor="middle" font-family="Tenor Sans" font-size="13" fill="${bg}">flo</text><text x="86" y="150" text-anchor="middle" font-family="Tenor Sans" font-size="13" fill="${bg}">ra</text></svg>`}

/* ── данные ── */
const CAT={face:'Лицо',body:'Тело',hair:'Волосы',sets:'Наборы'};
const P=[
 ['Сыворотка «Утро» с витамином C','face',2490,null,'30 мл','#FFE3C9','#F2A93B','bottle',4.9,['Хит'],[1,3,0,0,1],'Лёгкая сыворотка на розовой воде с 10% витамина C. Выравнивает тон и даёт сияние уже через две недели.','Вода розы, сок алоэ, аскорбилфосфат натрия (витамин C), сквалан, ниацинамид, масло шиповника.'],
 ['Крем «Облако» увлажняющий','face',2190,null,'50 мл','#E7DEFA','#B9A5EA','jar',4.8,[],[3,0,0,2,0],'Взбитый крем с экстрактом сирени и скваланом. Увлажняет на 24 часа и не оставляет плёнки.','Вода розы, экстракт сирени, сквалан, масло ши, глицерин, пантенол.'],
 ['Гель для умывания «Мята»','face',1290,1590,'150 мл','#D8F3E8','#5CC79B','tube',4.7,['−20%'],[0,0,3,0,1],'Мягкий гель на мятной воде: очищает поры, не стягивая кожу.','Мятная вода, сок алоэ, кокоглюкозид, цинк PCA, экстракт зелёного чая.'],
 ['Тоник «Роза»','face',1490,null,'200 мл','#FFE0E6','#E2557A','bottle',4.8,[],[1,1,2,2,0],'Розовая вода из Казанлыкской розы. Успокаивает покраснения и готовит кожу к сыворотке.','Вода дамасской розы, сок алоэ, бетаин, аллантоин.'],
 ['Ночная сыворотка «Шиповник»','face',2690,null,'30 мл','#FDE1D3','#E07A4F','bottle',4.9,['Новинка'],[1,1,0,1,3],'Масляная сыворотка на ночь с бакучиолом — растительной альтернативой ретинолу.','Масло шиповника, бакучиол, сквалан, масло жожоба, витамин E.'],
 ['Масло для тела «Лаванда»','body',1890,null,'100 мл','#ECE4FB','#8E73D9','bottle',4.9,[],[2,0,0,3,0],'Сухое масло с лавандой с Фрушка-Горы. Впитывается за минуту, успокаивает перед сном.','Масло миндаля, масло виноградной косточки, эфирное масло лаванды, витамин E.'],
 ['Скраб «Кофе и кокос»','body',1590,null,'250 г','#EFE2D6','#8A5A3C','jar',4.6,[],[0,2,0,0,3],'Кофе свежего помола из обжарочной по соседству и кокосовое масло. Кожа гладкая с первого раза.','Молотый кофе, тростниковый сахар, кокосовое масло, масло ши.'],
 ['Крем для рук «Миндаль»','body',790,null,'75 мл','#FFF1D9','#D8A24A','tube',4.8,[],[3,0,0,1,0],'Плотный крем для сухих рук. Не липнет — можно сразу браться за телефон.','Масло миндаля, масло ши, глицерин, пантенол, аллантоин.'],
 ['Шампунь «Крапива»','hair',1390,null,'250 мл','#DFF0D8','#6FA35C','tube',4.5,[],[0,0,3,0,0],'Бессульфатный шампунь с крапивой: волосы дольше остаются чистыми.','Отвар крапивы, кокоглюкозид, бетаин, протеины пшеницы.'],
 ['Маска для волос «Авокадо»','hair',1790,2090,'200 мл','#E2F0D0','#7FA03A','jar',4.7,['−15%'],[3,0,0,0,1],'Питательная маска для сухих кончиков. 5 минут — и волосы как после салона.','Масло авокадо, масло ши, цетиловый спирт, пантенол.'],
 ['Набор «Первый ритуал»','sets',4990,5970,'3 средства','#E7DEFA','#231B33','set',5,['Выгода 16%'],[2,2,1,1,1],'Гель «Мята», тоник «Роза» и крем «Облако» — базовый уход в подарочной коробке.','Гель для умывания 150 мл, тоник 200 мл, крем 50 мл.'],
 ['Набор «Тело в отпуске»','sets',3690,4270,'3 средства','#D8F3E8','#231B33','set',4.9,[],[2,1,0,2,1],'Скраб, масло и крем для рук — как неделя на море, только дома.','Скраб 250 г, масло 100 мл, крем для рук 75 мл.'],
 ['Мини-набор «Попробовать»','sets',1990,null,'5 миниатюр','#FFE3C9','#231B33','set',4.8,['Хит'],[1,1,1,1,1],'Пять миниатюр по 10 мл: попробуйте, что подойдёт, прежде чем брать полный объём.','Сыворотка, крем, тоник, гель, масло — по 10 мл.']
].map((r,i)=>({i,n:r[0],c:r[1],p:r[2],o:r[3],v:r[4],bg:r[5],col:r[6],sh:r[7],r:r[8],tg:r[9],ax:r[10],d:r[11],k:r[12],rv:[412,268,190,233,58,301,144,377,96,121,87,64,205][i]}));
const svgOf=(p,s)=>pkg(p.sh,p.col,p.bg,s);

/* ── шапка ── */
$('#hbot').innerHTML=pkg('bottle','#F2A93B','#FFE3C9','УТРО · 30 МЛ');
const hd=$('#hd');

/* ── лепестки ── */
const PT=[[8,18,34,'#B9A5EA',-20],[46,6,22,'#F7B9C8',30],[92,30,40,'#E7DEFA',60],[58,82,26,'#FFC46B',-40],[3,74,20,'#F7B9C8',10],[86,86,30,'#B9A5EA',80],[40,52,16,'#D9CCF5',-70]];
const hero=$('.hero');
PT.forEach(([x,y,s,c,r],i)=>hero.insertAdjacentHTML('beforeend',`<div class="pt" style="left:${x}%;top:${y}%;width:${s}px;height:${s*1.3}px" data-d="${(i%3+1)*.6}"><svg viewBox="0 0 20 26"><g transform="rotate(${r} 10 13)"><path d="M10 0C19 7 19 18 10 26C1 18 1 7 10 0z" fill="${c}"/><path d="M10 4V22" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></g></svg></div>`));

/* ── партия ── */
const ING=[['Вода розы','#F7B9C8',42,'Успокаивает и тонизирует','Основа сыворотки — дистиллят дамасской розы вместо обычной воды.'],
 ['Сок алоэ','#BFE3B0',25,'Увлажняет без плёнки','Свежий сок листьев: увлажняет и не оставляет липкости.'],
 ['Сквалан','#F5E6B8',12,'Защищает барьер кожи','Растительный сквалан из оливок — родной для кожи липид.'],
 ['Витамин C','#FFC46B',10,'Выравнивает тон, даёт сияние','Стабильная форма — не окисляется и не щиплет.'],
 ['Масло шиповника','#F29E6B',6,'Питает и восстанавливает','Холодного отжима, от фермеров Воеводины.'],
 ['Ниацинамид','#D9CCF5',5,'Сужает поры','5% — рабочая концентрация, без раздражения.']];
const cum=[0];ING.forEach(g=>cum.push(cum[cum.length-1]+g[2]));
const BODY='M60 150Q60 128 84 126H156Q180 128 180 150V380Q180 404 156 404H84Q60 404 60 380Z';
$('#btc').innerHTML=`<svg viewBox="0 -60 240 480" aria-label="Флакон сыворотки наполняется ингредиентами">
 <defs><clipPath id="bcl"><path d="${BODY}"/></clipPath><linearGradient id="bgl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient></defs>
 <ellipse cx="120" cy="412" rx="78" ry="9" fill="#231B33" opacity=".12"/>
 <path d="${BODY}" fill="url(#bgl)"/>
 <g clip-path="url(#bcl)"><path id="liq" fill="#F7B9C8"/><g id="lay">${ING.map(g=>`<rect x="40" width="160" height="0" fill="${g[1]}"/>`).join('')}</g><path id="mix" opacity="0"/></g>
 <path id="drp" d="M0 -16C7 -5 10 1 10 6A10 10 0 0 1 -10 6C-10 1 -7 -5 0 -16Z" fill="#F7B9C8" opacity="0"/>
 <path d="M100 126V104H140V126" fill="rgba(255,255,255,.6)" stroke="#231B33" stroke-width="2.5" stroke-linejoin="round"/>
 <path d="${BODY}" fill="none" stroke="#231B33" stroke-width="2.5"/>
 <path d="M72 160V350" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>
 <g id="lab" opacity="0"><rect x="80" y="214" width="80" height="120" rx="8" fill="#FBF7F2" stroke="#231B33" stroke-width="1.5"/><text x="120" y="248" text-anchor="middle" font-family="Tenor Sans" font-size="20" fill="#231B33">flora</text><text x="120" y="270" text-anchor="middle" font-family="Lora" font-style="italic" font-size="15" fill="#7E63D6">Утро</text><path d="M94 284H146" stroke="#231B33" stroke-width=".8"/><text x="120" y="302" text-anchor="middle" font-family="Golos Text" font-size="9" letter-spacing="1.2" fill="#231B33">№ 047 · 03.12</text><text x="120" y="318" text-anchor="middle" font-family="Golos Text" font-size="9" letter-spacing="1.2" fill="#7A7088">30 МЛ · 200 ШТ</text></g>
 <g id="cap"><rect x="96" y="92" width="48" height="20" rx="4" fill="#D9B46A"/><rect x="103" y="22" width="34" height="74" rx="15" fill="#231B33"/><path d="M110 34V80" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".25"/></g>
</svg>`;
$('#btr').innerHTML=ING.map(g=>`<div class="ig"><i style="background:${g[1]}"></i><b>${g[0]}</b><span>0%</span></div>`).join('');
const hx=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));
const LV=v=>404-2.44*v;
const B={top:LV(0),amp:2,col:'#F7B9C8',t:0};
const lays=$$('#lay rect'),mix=$('#mix'),btr=$('#btr'),liq=$('#liq'),drp=$('#drp'),cap=$('#cap'),lab=$('#lab'),igs=$$('#btr .ig'),btend=$('#btend');
let act=-1;
function wave(){const y=B.top,a=B.amp,t=B.t;let d=`M40 ${y+Math.sin(t)*a}`;
  for(let x=50;x<=200;x+=10)d+=`L${x} ${(y+Math.sin(x*.07+t)*a+Math.sin(x*.13-t*1.3)*a*.4).toFixed(2)}`;
  d+='L200 420L40 420Z';liq.setAttribute('d',d);mix.setAttribute('d',d)}
function draw(p){p=gsap.utils.clamp(0,7,p);const i=Math.min(6,Math.floor(p)),f=p-i;
  const am=ING.map((g,j)=>j<i?g[2]:j>i?0:g[2]*gsap.parseEase('power2.inOut')(gsap.utils.clamp(0,1,(f-.35)/.65)));
  const lvl=am.reduce((a,b)=>a+b,0);B.top=LV(lvl);
  const splash=i<6&&f>=.35&&f<.65?1-(f-.35)/.3:0;B.amp=2+9*splash;
  let w=0,c=[0,0,0];am.forEach((v,j)=>{const r=hx(ING[j][1]);w+=v;c=c.map((x,k)=>x+r[k]*v)});
  B.col=w?`rgb(${c.map(x=>Math.round(x/w)).join(',')})`:ING[0][1];
  let tj=0;am.forEach((v,j)=>{if(v>.01)tj=j});liq.setAttribute('fill',ING[tj][1]);
  lays.forEach((r,j)=>{if(j>=tj||!am[j]){r.setAttribute('height',0);return}const y0=LV(cum[j]+am[j]);r.setAttribute('y',y0);r.setAttribute('height',LV(cum[j])-y0+.6)});
  if(i<6&&f<.35){const k=f/.35;drp.setAttribute('fill',ING[i][1]);drp.setAttribute('opacity',k<.92?1:0);drp.setAttribute('transform',`translate(120 ${-30+(LV(cum[i])+4+30)*k*k}) scale(${1-k*.15} ${1+k*.25})`)}else drp.setAttribute('opacity',0);
  const e=i===6?f:0;
  cap.setAttribute('transform',`translate(0 ${(-170*(1-gsap.parseEase('power3.in')(gsap.utils.clamp(0,1,e/.45))) + (i===6?0:0)).toFixed(1)})`);
  cap.setAttribute('opacity',i<6&&lvl<1?0:i<6?0:1);
  const le=gsap.utils.clamp(0,1,(e-.4)/.3);lab.setAttribute('opacity',le);lab.setAttribute('transform',`translate(120 274) rotate(${(1-le)*-8}) scale(${1.15-le*.15}) translate(-120 -274)`);
  mix.setAttribute('fill',B.col);mix.setAttribute('opacity',gsap.utils.clamp(0,1,(e-.15)/.35));
  const eo=gsap.utils.clamp(0,1,(e-.6)/.3);btend.style.opacity=eo;if(innerWidth<=900)btr.style.opacity=1-eo;else btr.style.opacity='';
  igs.forEach((el,j)=>{el.lastChild.textContent=Math.round(am[j])+'%';el.classList.toggle('on',j===i);el.classList.toggle('dn',j<i)});
  if(i!==act){act=i;const st=$('#btst');st.innerHTML=i<6?`<b>${ING[i][0]} · ${ING[i][2]}%</b><p>${ING[i][3]}. ${ING[i][4]}</p>`:'<b>Встряхнуть — и готово</b><p>Закрываем пипеткой, клеим этикетку с номером партии и датой варки.</p>';
    if(!reduce)gsap.fromTo(st.children,{y:18,opacity:0},{y:0,opacity:1,duration:.6,stagger:.06,ease:'expo.out',overwrite:true})}
  if(reduce)wave()}
cap.setAttribute('opacity',0);

/* ── каталог ── */
const S={cat:'all',sort:'pop',likes:new Set(),cart:new Map(),promo:false,dv:'c',step:'cart',rit:null};
const CH=[['all','Все'],['face','Лицо'],['body','Тело'],['hair','Волосы'],['sets','Наборы'],['fav','♥ Избранное']];
$('#chips').insertAdjacentHTML('beforeend',CH.map(([k,n])=>`<button type="button" data-c="${k}"${k==='all'?' class="on"':''}>${n}</button>`).join(''));
const pill=$('#chips .pill');
function movePill(inst){const b=$('#chips button.on');if(!b)return;const o={x:b.offsetLeft,y:b.offsetTop,width:b.offsetWidth};inst||reduce?gsap.set(pill,o):gsap.to(pill,{...o,duration:.6,ease:'expo.out'})}
const card=(p,k)=>`<article class="pr${k===0&&S.cat==='all'&&S.sort==='pop'?' big':''}" data-i="${p.i}" data-cur="Смотреть"><div class="im" style="background:${p.bg}">${p.tg.length?`<div class="tg">${p.tg.map(t=>`<span>${t}</span>`).join('')}</div>`:''}<button class="lk" type="button" data-lk="${p.i}" aria-label="В избранное">${S.likes.has(p.i)?'♥':'♡'}</button>${svgOf(p)}</div>
 <div class="bd"><div class="st">★ ${String(p.r).replace('.',',')} <span>· ${p.rv} отзывов</span></div><h3>${p.n}</h3><div class="m">${p.v} · ${CAT[p.c]}</div><div class="pf"><span class="p">${rsd(p.p)}${p.o?`<s>${rsd(p.o)}</s>`:''}</span><button class="add" type="button" data-add="${p.i}" aria-label="В корзину">+</button></div></div></article>`;
function list(){let L=P.filter(p=>S.cat==='all'||(S.cat==='fav'?S.likes.has(p.i):p.c===S.cat));
  if(S.sort==='lo')L=[...L].sort((a,b)=>a.p-b.p);if(S.sort==='hi')L=[...L].sort((a,b)=>b.p-a.p);if(S.sort==='rt')L=[...L].sort((a,b)=>b.r-a.r);return L}
function grid(anim){const g=$('#grid'),L=list();
  const put=()=>{g.innerHTML=L.length?L.map(card).join(''):'<p style="grid-column:1/-1;color:var(--mut);padding:40px 0">Пока ничего в избранном — нажмите ♡ на карточке.</p>';
    if(anim&&!reduce)gsap.from(g.children,{y:40,opacity:0,duration:.8,stagger:.05,ease:'expo.out',clearProps:'all'});ScrollTrigger.refresh()};
  if(anim&&!reduce&&g.children.length)gsap.to(g.children,{y:-14,opacity:0,duration:.22,stagger:.015,onComplete:put,overwrite:true});else put()}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#chips button').forEach(x=>x.classList.toggle('on',x===b));S.cat=b.dataset.c;movePill();grid(true)});
$('#sort').addEventListener('change',e=>{S.sort=e.target.value;grid(true)});
addEventListener('resize',()=>movePill(true));
function like(i){S.likes.has(i)?S.likes.delete(i):S.likes.add(i);$('#likeN').textContent=S.likes.size;bump('#likeB');
  $$(`[data-lk="${i}"]`).forEach(b=>{b.textContent=S.likes.has(i)?'♥':'♡';reduce||gsap.fromTo(b,{scale:1.5},{scale:1,duration:.6,ease:'elastic.out(1,.4)'})});
  toast(S.likes.has(i)?'Добавлено в избранное':'Убрано из избранного');if(S.cat==='fav')grid(true)}
function bump(s){const b=$(s);b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
$('#likeB').addEventListener('click',()=>{$$('#chips button').forEach(x=>x.classList.toggle('on',x.dataset.c==='fav'));S.cat='fav';movePill();grid(true);Kit.scrollTo($('#shop'),{offset:-80})});

/* ── корзина ── */
const FREE=4000,DV={c:['Курьер по Нови-Саду',390],p:['Post Express, 1–2 дня',250],s:['Самовывоз, Змај Јовина 14',0]};
function add(i,q=1,from){S.cart.set(i,(S.cart.get(i)||0)+q);upd();bump('#cartB');
  const b=from&&from.closest('.pr,.pm')?.querySelector('.im');if(b&&!reduce)fly(b,P[i]);
  toast(`«${P[i].n.replace(/ «.*/,'').replace(/«|»/g,'')}» — в корзине`)}
function fly(src,p){const r=src.getBoundingClientRect(),t=$('#cartB').getBoundingClientRect(),s=Math.min(r.width,r.height)*.6;
  const f=document.createElement('div');f.className='fly';f.style.cssText=`left:${r.left+r.width/2-s/2}px;top:${r.top+r.height/2-s/2}px;width:${s}px;height:${s}px;background:${p.bg}`;f.innerHTML=svgOf(p);document.body.append(f);
  const dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2);
  gsap.to(f,{x:dx,duration:.8,ease:'power1.in'});gsap.to(f,{y:dy,duration:.8,ease:'back.in(1.6)'});gsap.to(f,{scale:.12,rotate:-30,borderRadius:'50%',duration:.8,ease:'power2.in',onComplete:()=>f.remove()})}
const qtyAll=()=>[...S.cart.values()].reduce((a,b)=>a+b,0);
function tot(){let sub=0;S.cart.forEach((q,i)=>sub+=P[i].p*q);
  const rit=S.rit&&S.rit.every(i=>S.cart.has(i))?Math.round(S.rit.reduce((a,i)=>a+P[i].p,0)*.15):0;
  const pr=S.promo?Math.round((sub-rit)*.1):0;const ship=!sub||S.dv==='s'||sub>=FREE?0:DV[S.dv][1];
  return {sub,rit,pr,ship,all:sub-rit-pr+ship}}
function upd(){$('#cartN').textContent=qtyAll();if($('#dr').classList.contains('op'))drawer()}
const ov=$('#ov'),dr=$('#dr'),pm=$('#pm');
function openDr(){S.step=S.step==='ok'?'cart':S.step;drawer();dr.classList.add('op');ov.classList.add('op');Kit.stop()}
function closeAll(){dr.classList.remove('op');pm.classList.remove('op');ov.classList.remove('op');Kit.start()}
ov.addEventListener('click',closeAll);addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#cartB').addEventListener('click',openDr);
function drawer(){const T=tot(),n=qtyAll();let h=`<div class="dr-h"><h3>${S.step==='form'?'Оформление':'Корзина'}</h3><button type="button" data-x aria-label="Закрыть">×</button></div>`;
  if(S.step==='ok'){dr.innerHTML=h+`<div class="dr-ok"><i>✓</i><h3>Заказ ${S.ok} принят</h3><p style="color:var(--mut);margin:12px 0 26px">Позвоним в течение 15 минут, чтобы подтвердить. В посылке — пробник новой сыворотки «Шиповник».</p><button class="btn" type="button" data-x>Вернуться в магазин</button></div>`;return}
  if(!n){dr.innerHTML=h+`<div class="dr-e"><p style="font:400 26px 'Tenor Sans';color:var(--ink)">Пока пусто</p><p style="margin:8px 0 24px">Начните с сыворотки «Утро» — её берут чаще всего.</p><button class="btn sm" type="button" data-go>В каталог</button></div>`;return}
  const left=FREE-T.sub;
  h+=`<div class="dr-s">${left>0?`До бесплатной доставки — <b>${rsd(left)}</b>`:'<b>Доставка бесплатная</b> · и пробник в подарок'}<div class="sb"><i style="width:${Math.min(100,T.sub/FREE*100)}%"></i></div></div>`;
  if(S.step==='cart'){h+=`<div class="dr-l">${[...S.cart].map(([i,q])=>{const p=P[i];return `<div class="ci"><div class="t" style="background:${p.bg}">${svgOf(p)}</div><div><b>${p.n}</b><small>${p.v}${S.rit&&S.rit.includes(i)&&T.rit?' · в ритуале −15%':''}</small><div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="Меньше">−</button><span>${q}</span><button type="button" data-q="${i}" data-d="1" aria-label="Больше">+</button></div></div><b>${rsd(p.p*q)}</b></div>`}).join('')}</div>`;
    h+=`<div class="dr-f">${S.promo?'<div class="sm"><span>Промокод FLORA10</span><span>−10%</span></div>':`<div class="pc"><input id="pcI" placeholder="Промокод (попробуйте FLORA10)" aria-label="Промокод"><button class="btn sm o" type="button" data-pc>Применить</button></div>`}
     <div class="sm"><span>Товары</span><span>${rsd(T.sub)}</span></div>${T.rit?`<div class="sm"><span>Ритуал −15%</span><span>−${rsd(T.rit)}</span></div>`:''}${T.pr?`<div class="sm"><span>Промокод</span><span>−${rsd(T.pr)}</span></div>`:''}
     <div class="sm t"><span>Итого</span><span>${rsd(T.sub-T.rit-T.pr)}</span></div><button class="btn" type="button" data-next>Оформить заказ</button></div>`}
  else{h+=`<div class="dr-l"><div class="dv" style="margin:14px 0">${Object.entries(DV).map(([k,[t,c]])=>`<label><span><input type="radio" name="dv" value="${k}"${S.dv===k?' checked':''}>${t}</span><b>${!c||T.sub>=FREE?'бесплатно':rsd(c)}</b></label>`).join('')}</div>
     <div style="display:grid;gap:8px"><input id="fN" placeholder="Имя" autocomplete="name" value="${S.fN||''}"><input id="fP" placeholder="Телефон, +381…" inputmode="tel" autocomplete="tel" value="${S.fP||''}">${S.dv==='s'?'':`<input id="fA" placeholder="Адрес доставки" autocomplete="street-address" value="${S.fA||''}">`}</div></div>
     <div class="dr-f"><div class="sm"><span>Товары со скидками</span><span>${rsd(T.sub-T.rit-T.pr)}</span></div><div class="sm"><span>Доставка</span><span>${T.ship?rsd(T.ship):'бесплатно'}</span></div><div class="sm t"><span>К оплате</span><span>${rsd(T.all)}</span></div>
     <button class="btn" type="button" data-ok>Подтвердить заказ</button><button type="button" data-back style="color:var(--mut);font-size:14px">← Вернуться к корзине</button></div>`}
  dr.innerHTML=h}
const keep=()=>['fN','fP','fA'].forEach(k=>{const el=$('#'+k);if(el)S[k]=el.value});
dr.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-x]')){closeAll();if(S.step==='ok'){S.step='cart'}return}
  if(t.closest('[data-go]')){closeAll();Kit.scrollTo($('#shop'),{offset:-80});return}
  const q=t.closest('[data-q]');if(q){const i=+q.dataset.q,v=(S.cart.get(i)||0)+ +q.dataset.d;v>0?S.cart.set(i,v):S.cart.delete(i);upd();return}
  if(t.closest('[data-pc]')){const v=$('#pcI').value.trim().toUpperCase();if(v==='FLORA10'){S.promo=true;drawer();toast('Промокод применён: −10%')}else{$('#pcI').classList.add('err');toast('Такого промокода нет')}return}
  if(t.closest('[data-next]')){S.step='form';drawer();return}
  if(t.closest('[data-back]')){keep();S.step='cart';drawer();return}
  if(t.closest('[data-ok]')){keep();let bad=0;[['fN',v=>v.trim().length>1],['fP',v=>v.replace(/\D/g,'').length>=8],['fA',v=>v.trim().length>4]].forEach(([k,ok])=>{const el=$('#'+k);if(el){const b=!ok(el.value);el.classList.toggle('err',b);bad+=b}});
    if(bad){toast('Проверьте поля, отмеченные красным');return}
    S.ok='FL-'+String(Math.floor(1e5+Math.random()*9e5));S.cart.clear();S.promo=false;S.rit=null;S.step='ok';upd();drawer()}});
dr.addEventListener('change',e=>{if(e.target.name==='dv'){keep();S.dv=e.target.value;drawer()}});

/* ── карточка товара ── */
function openP(i){const p=P[i];let q=1;const TB=[['Описание',p.d],['Состав',p.k],['Как применять',p.c==='sets'?'Каждое средство — по инструкции на коробке. Порядок: очищение, тонизирование, уход.':p.c==='hair'?'Нанесите на влажные волосы, помассируйте, смойте через 1–5 минут.':'Небольшое количество — на чистую кожу, лёгкими похлопывающими движениями. Утром и вечером.']];
  pm.innerHTML=`<button class="x" type="button" aria-label="Закрыть">×</button><div class="im" style="background:${p.bg}">${svgOf(p)}</div><div class="in"><div class="st" style="color:var(--amb);font-weight:600;font-size:14px">★ ${String(p.r).replace('.',',')} <span style="color:var(--mut);font-weight:400">· ${p.rv} отзывов</span></div><h2>${p.n}</h2><div style="color:var(--mut);font-size:14px">${p.v} · партия № 047 · сварено 3 декабря</div>
   <div style="font:700 24px 'Golos Text'">${rsd(p.p)}${p.o?` <s style="font-weight:400;font-size:16px;color:var(--mut)">${rsd(p.o)}</s>`:''}</div>
   <div class="tabs">${TB.map((t,k)=>`<button type="button" data-t="${k}"${k?'':' class="on"'}>${t[0]}</button>`).join('')}</div><p class="tc">${TB[0][1]}</p>
   <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div class="qty"><button type="button" data-m="-1" aria-label="Меньше">−</button><span>1</span><button type="button" data-m="1" aria-label="Больше">+</button></div><button class="btn" type="button" data-padd style="flex:1">В корзину · <span>${rsd(p.p)}</span></button></div>
   <button type="button" data-plk style="font-size:14px;color:var(--mut);text-align:left">${S.likes.has(i)?'♥ В избранном':'♡ Добавить в избранное'}</button></div>`;
  pm.onclick=e=>{const t=e.target;if(t.closest('.x'))return closeAll();
    const tb=t.closest('[data-t]');if(tb){$$('.tabs button',pm).forEach(b=>b.classList.toggle('on',b===tb));const tc=$('.tc',pm);tc.textContent=TB[+tb.dataset.t][1];reduce||gsap.fromTo(tc,{opacity:0,y:8},{opacity:1,y:0,duration:.4})}
    const m=t.closest('[data-m]');if(m){q=Math.max(1,q+ +m.dataset.m);$('.qty span',pm).textContent=q;$('[data-padd] span',pm).textContent=rsd(p.p*q)}
    if(t.closest('[data-padd]')){add(i,q,t);setTimeout(closeAll,250)}
    if(t.closest('[data-plk]')){like(i);t.closest('[data-plk]').textContent=S.likes.has(i)?'♥ В избранном':'♡ Добавить в избранное'}};
  pm.classList.add('op');ov.classList.add('op');Kit.stop();if(!reduce)gsap.fromTo($('.im svg',pm),{y:60,rotate:-8,opacity:0},{y:0,rotate:0,opacity:1,duration:1,ease:'expo.out',delay:.1})}
$('#grid').addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){e.stopPropagation();add(+a.dataset.add,1,a);a.classList.add('ok');a.textContent='✓';setTimeout(()=>{a.classList.remove('ok');a.textContent='+'},1200);return}
  const l=e.target.closest('[data-lk]');if(l){like(+l.dataset.lk);return}
  const c=e.target.closest('.pr');if(c)openP(+c.dataset.i)});

/* ── подбор ── */
const AX=['Увлажнение','Сияние','Баланс','Спокойствие','Обновление'];
const QZ=[['Какой у вас тип кожи?',[['Сухая',[3,0,0,1,0]],['Нормальная',[1,1,1,1,1]],['Комбинированная',[1,0,2,0,1]],['Жирная',[0,0,3,0,1]],['Чувствительная',[1,0,0,3,0]],['Не знаю',[1,1,1,1,0]]]],
 ['Что беспокоит больше всего?',[['Сухость и стянутость',[3,0,0,1,0]],['Тусклый цвет',[0,3,0,0,1]],['Расширенные поры',[0,0,3,0,1]],['Покраснения',[0,0,0,3,0]],['Первые морщинки',[1,1,0,0,3]],['Ничего, профилактика',[1,1,1,1,1]]]],
 ['Сколько вам лет?',[['До 25',[0,1,2,0,0]],['25–35',[1,2,0,0,1]],['35–45',[2,1,0,0,2]],['45+',[3,0,0,1,3]]]],
 ['Сколько шагов ухода готовы делать?',[['1–2, минимум',[0,0,0,0,0],2],['3 — оптимально',[0,0,0,0,0],3],['4 и больше, люблю ритуалы',[0,0,0,0,0],4]]]];
const RN=['Глоток воды','Утреннее сияние','Ровный баланс','Тихая кожа','Новая глава'];
const Q={i:0,a:[]};const R=118,ang=k=>(-90+72*k)*Math.PI/180;
const pt=(k,v)=>[Math.cos(ang(k))*R*v,Math.sin(ang(k))*R*v];
const rad=$('#rad');
rad.innerHTML=[.25,.5,.75,1].map(s=>`<polygon points="${AX.map((_,k)=>pt(k,s).join(',')).join(' ')}" fill="none" stroke="rgba(255,255,255,.12)"/>`).join('')+AX.map((a,k)=>{const [x,y]=pt(k,1),[lx,ly]=pt(k,1.2);return `<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="rgba(255,255,255,.12)"/><text x="${lx}" y="${ly+4}" text-anchor="${Math.abs(lx)<5?'middle':lx>0?'start':'end'}">${a}</text>`}).join('')+
 `<polygon id="rpo" fill="rgba(185,165,234,.35)" stroke="#B9A5EA" stroke-width="2" stroke-linejoin="round"/>${AX.map((_,k)=>`<circle class="rdt" r="4.5" fill="#B9A5EA"/>`).join('')}`;
const RV={v:[.3,.3,.3,.3,.3]};
function rdraw(){const ps=RV.v.map((v,k)=>pt(k,v));$('#rpo').setAttribute('points',ps.map(p=>p.join(',')).join(' '));$$('.rdt',rad).forEach((c,k)=>{c.setAttribute('cx',ps[k][0]);c.setAttribute('cy',ps[k][1])})}
function prof(){const v=[1,1,1,1,1];Q.a.forEach((o,qi)=>QZ[qi][1][o][1].forEach((x,k)=>v[k]+=x));return v}
function rtarget(){const v=prof(),m=Math.max(...v,4);const tv=v.map(x=>.18+.82*x/m);reduce?(RV.v=tv,rdraw()):gsap.to(RV.v,{...tv,duration:1,ease:'elastic.out(1,.55)',onUpdate:rdraw})}
rdraw();
function qz(){const c=$('#qzc');
  if(Q.i>=QZ.length)return result();
  c.classList.remove('done');$('#qzp').innerHTML=QZ.map((_,k)=>`<i class="${k<Q.i?'on':''}"></i>`).join('');
  $('#qzn').textContent=`Вопрос ${Q.i+1} из ${QZ.length}`;$('#qzh').textContent=QZ[Q.i][0];
  $('#qzo').innerHTML=QZ[Q.i][1].map((o,k)=>`<button type="button" data-o="${k}"${Q.a[Q.i]===k?' class="on"':''}>${o[0]}</button>`).join('');
  $('#qzb').disabled=!Q.i;$('#qzs').textContent=Q.i?'':'Выбор сразу двигает профиль →';
  if(!reduce)gsap.from(['#qzh',...$$('#qzo button')],{y:20,opacity:0,duration:.6,stagger:.04,ease:'expo.out'})}
function result(){const v=prof(),n=QZ[3][1][Q.a[3]][2];const top=v.indexOf(Math.max(...v));
  const pick=P.filter(p=>p.c!=='sets').map(p=>({p,s:p.ax.reduce((a,x,k)=>a+x*v[k],0)+(p.c==='face'?6:0)+(p.c==='hair'?-8:0)})).sort((a,b)=>b.s-a.s).slice(0,n).map(x=>x.p);
  const sum=pick.reduce((a,p)=>a+p.p,0),nw=Math.round(sum*.85);
  const c=$('#qzc');c.classList.add('done');
  $('#qzr').innerHTML=`<small style="font:600 12px 'Golos Text';letter-spacing:.14em;text-transform:uppercase;color:var(--lil)">Ваш ритуал · акцент: ${AX[top].toLowerCase()}</small><h3>«${RN[top]}»</h3><div class="rit">${pick.map((p,k)=>`<div><span class="th" style="background:${p.bg}">${svgOf(p)}</span><span><small>Шаг ${k+1}</small><b>${p.n}</b></span><em>${rsd(p.p)}</em></div>`).join('')}</div>
   <div class="qz-t"><span><s>${rsd(sum)}</s><br><b>${rsd(nw)}</b></span><span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="ritA">Добавить ритуал −15%</button><button class="btn sm" type="button" id="ritR" style="background:rgba(255,255,255,.1);color:#fff">Заново</button></span></div>`;
  $('#ritA').onclick=e=>{S.rit=pick.map(p=>p.i);pick.forEach(p=>S.cart.set(p.i,Math.max(1,S.cart.get(p.i)||0)));upd();bump('#cartB');toast(`Ритуал «${RN[top]}» в корзине, скидка 15%`);setTimeout(openDr,350)};
  $('#ritR').onclick=()=>{Q.i=0;Q.a=[];rtarget();qz()};
  if(!reduce)gsap.from($$('#qzr > *, .rit > div'),{y:24,opacity:0,duration:.8,stagger:.06,ease:'expo.out'})}
$('#qzo').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;Q.a[Q.i]=+b.dataset.o;$$('#qzo button').forEach(x=>x.classList.toggle('on',x===b));rtarget();
  $$('#qzp i')[Q.i]?.classList.add('on');setTimeout(()=>{Q.i++;qz()},reduce?0:420)});
$('#qzb').addEventListener('click',()=>{if(Q.i>0){Q.i--;Q.a.length=Q.i;rtarget();qz()}});
qz();

grid(false);requestAnimationFrame(()=>movePill(true));
document.fonts.ready.then(()=>movePill(true));

/* ── движение ── */
const pl=$('.pl');
if(reduce){pl.classList.add('off');draw(7);return}

gsap.ticker.add((t)=>{B.t=t*2.2;wave()});
draw(0);

Kit.stop();
const h1s=$('.hero h1');
const plq=$('#plq'),pln=$('#pln'),cnt={n:0};
gsap.timeline({onComplete:()=>{pl.classList.add('off');Kit.start();Kit.release();intro()}})
 .to(plq,{attr:{y:52},duration:1.3,ease:'power2.inOut'})
 .to(cnt,{n:47,duration:1.3,ease:'power2.inOut',onUpdate:()=>pln.textContent=String(Math.round(cnt.n)).padStart(3,'0')},0)
 .fromTo(pl,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(0% 0% 100% 0%)',duration:1,ease:'expo.inOut'},'+=.25');
gsap.set('.cap',{clipPath:'inset(100% 0% 0% 0% round 999px)'});gsap.set('.cap img',{scale:1.35});
gsap.set(['.h-bot','.h-bd','.pt'],{opacity:0});
function intro(){const s=h1s._split;
  const tl=gsap.timeline();
  if(s)tl.from(s.words,{yPercent:115,rotate:4,duration:1.3,stagger:.06,ease:'expo.out'},0);
  tl.from(['.hero .ey','.hero .ld','.h-b','.h-r'],{y:30,opacity:0,duration:1.1,stagger:.08,ease:'expo.out'},.2)
   .to('.cap',{clipPath:'inset(0% 0% 0% 0% round 999px)',duration:1.5,ease:'expo.inOut'},0)
   .to('.cap img',{scale:1,duration:2.2,ease:'expo.out'},.3)
   .fromTo('.h-bot',{y:120,rotate:-18,opacity:0},{y:0,rotate:-6,opacity:1,duration:1.5,ease:'expo.out'},.7)
   .fromTo('.h-bd',{scale:.6,opacity:0},{scale:1,opacity:1,duration:1,ease:'back.out(1.8)'},1)
   .fromTo('.pt',{scale:0,opacity:0},{scale:1,opacity:1,duration:1.2,stagger:.06,ease:'back.out(2)'},.8)}

Kit.ready(()=>{
  /* лепестки плавают и тянутся за мышью */
  $$('.pt').forEach((p,i)=>{gsap.to(p,{yPercent:(i%2?1:-1)*40,rotate:(i%2?1:-1)*18,duration:3+i*.4,repeat:-1,yoyo:true,ease:'sine.inOut',delay:i*.2});
    p._x=gsap.quickTo(p,'x',{duration:.9,ease:'power3'});p._y=gsap.quickTo(p,'y',{duration:.9,ease:'power3'})});
  if(fine)hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
    $$('.pt').forEach(p=>{const d=+p.dataset.d*40;p._x(nx*d);p._y(ny*d)})});
  gsap.to('.h-bot',{yPercent:-40,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.cap img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  /* шапка прячется при прокрутке вниз */
  ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{const y=s.scroll();hd.classList.toggle('sc',y>40);hd.classList.toggle('hid',s.direction>0&&y>500)}});

  /* партия: флакон наполняется по рецептуре */
  const st={p:0};
  gsap.to(st,{p:7,ease:'none',onUpdate:()=>draw(st.p),scrollTrigger:{trigger:'#batch',pin:true,start:'top top',end:()=>'+='+innerHeight*3.6,scrub:.6,invalidateOnRefresh:true}});

  /* каталог появляется */
  gsap.from('#grid > *',{y:60,opacity:0,duration:1,stagger:.06,ease:'expo.out',clearProps:'all',scrollTrigger:{trigger:'#grid',start:'top 85%'}});
  gsap.from('.qz-c,.qz-v',{y:60,opacity:0,duration:1.2,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'.qz-g',start:'top 85%'}});
  ScrollTrigger.create({trigger:'.qz-v',start:'top 75%',once:true,onEnter:()=>{RV.v=[0,0,0,0,0];rdraw();rtarget()}});

  /* большое flora в подвале */
  gsap.from('.ft-big span',{yPercent:100,ease:'none',stagger:.08,scrollTrigger:{trigger:'.ft-big',start:'top bottom',end:'bottom bottom',scrub:.6}});
  ScrollTrigger.sort();ScrollTrigger.refresh();
});
})();

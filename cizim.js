// Silah çizimleri: şıklardaki parçalar çizim üzerinde harfle işaretlenir.
// cizim([['A','gez',1],['B','namlu',0]]) -> doğru şık yeşil, diğerleri kırmızı işaretli SVG'ler
{
const zig=(x,y,w,h,n)=>{let d=`M${x} ${y+h/2}`;for(let i=0;i<n;i++)d+=`L${(x+w*(i+.5)/n).toFixed(1)} ${i%2?y+h:y}`;return d+`L${x+w} ${y+h/2}`};
const zigD=(x,y,w,h,n)=>{let d=`M${x+w/2} ${y}`;for(let i=0;i<n;i++)d+=`L${i%2?x+w:x} ${(y+h*(i+.5)/n).toFixed(1)}`;return d+`L${x+w/2} ${y+h}`};
const fisek=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="cu" d="M14 1h-6q-7 2-8 5 1 3 8 5h6z"/><path class="br" d="M14 0h24v12h-24z"/><path class="br" d="M38-1h3v14h-3z"/></g>`;
const S={};
// her parça: [uç x, uç y, etiketin kenarı]
S.tabanca={ad:'Yarı otomatik tabanca, kesit (namlu solda)',w:400,h:318,p:{
 arpacik:[63,62,'u'],namlu:[118,87,'u'],kilitleme:[190,80,'u'],kovanbos:[238,74,'u'],tirnak:[257,82,'u'],igne:[276,95,'u'],igneyay:[300,95,'u'],gez:[309,62,'u'],ikaz:[327,82,'u'],surgu:[90,76,'u'],namluyatagi:[52,88,'u'],
 sarjoremn:[290,150,'r'],horozem:[338,112,'r'],igneem:[262,95,'u'],yatak:[224,95,'u'],horoz:[343,92,'r'],kabzaem:[347,170,'r'],emniyet:[305,131,'r'],cikarici:[272,121,'r'],kabza:[338,215,'r'],sarjor:[297,222,'r'],kapak:[325,287,'r'],gerdel:[290,219,'r'],syay:[300,250,'r'],yuva:[322,205,'r'],kilit:[318,274,'r'],
 yay:[120,115,'d'],kurs:[212,119,'d'],govde:[95,133,'d'],rampa:[250,117,'d'],tutucu:[230,130,'d'],korkuluk:[172,176,'d'],tetik:[203,162,'d'],manivela:[250,147,'d'],smandal:[250,170,'d'],kizak:[150,123,'d']},
 c:`<path class="fr" d="M70 122H336L346 140 341 158 371 288H282L254 176H242Q240 194 222 194H182Q166 194 165 176V142H78Q70 138 70 122Z"/><path class="bos" d="M174 146h60l4 24q0 14-16 14h-36q-12 0-12-14z"/>
 <path class="sl" d="M48 70H214V78H262V70H334V122H48Z"/><path class="ic" d="M56 80H258V86H250V122H56Z"/><path class="cz" d="M312 76v38M318 76v38M324 90v24"/>
 <path class="nm" d="M40 84H206V106H40Z"/><path class="ic" d="M40 90.500H206V99.500H40Z"/><path class="cz" d="M46 99.500l14-9M66 99.500l14-9M86 99.500l14-9M106 99.500l14-9M126 99.500l14-9M146 99.500l14-9M166 99.500l14-9M186 99.500l14-9"/>
 <path class="nm" d="M182 84v-6h6v4h4v-4h6v6zM206 80H248V110H206Z"/><path class="ic" d="M208 86.500H248V103.500H208Z"/>${fisek(209,88.500,1)}
 <path class="nm" d="M205 110h16l-3 15h-9z"/><path class="ig" d="M242 110h7l10 12h-17z"/>
 <path class="ya" d="${zig(62,109,136,11,26)}"/><path class="cz" d="M60 114.500H200"/>
 <path class="ig" d="M249 79h22v7h-17v5h-5z"/><path class="ic" d="M253 90h70v10h-70z"/><path class="ig" d="M253 93.500h66v3h-66z"/><path class="ya" d="${zig(284,90.500,32,9,12)}"/>
 <path class="ko" d="M58 58h9l2 12H56zM302 58h5v5h5v-5h5v12h-15z"/><path class="ig" d="M322 78h12v5h-12z"/>
 <path class="ko" d="M330 130l4-28q2-18 14-22l6 8q-9 8-7 22l2 20z"/><circle class="ci" cx="338" cy="127" r="3.500"/>
 <path class="ko" d="M212 127h36v7h-36z"/><path class="ig" d="M264 122l4-9h12v9z"/><path class="or" d="M292 127h26v8h-26z"/>
 <path class="ko" d="M200 142h12q-2 18-10 32l-7-3q7-14 5-29z"/><path class="mn" d="M209 147H322L334 130"/>
 <path class="yv" d="M243 136H309L352 288H285Z"/><circle class="ko" cx="250" cy="170" r="5"/>
 <g transform="translate(250 138) skewX(15)"><path class="mg" d="M0 0h52v140h-52z"/>${[4,21,38,55].map(y=>fisek(4,y,1.05)).join('')}<path class="ig" d="M3 72h44v9h-26v9h-9v-9h-9z"/><path class="ya" d="${zigD(12,86,30,42,9)}"/><path class="or" d="M14 130h24v6h-24z"/><path class="ko" d="M-3 140h58v9h-58z"/></g>
 <path class="or" d="M343 152l6 0 8 34-6 1z"/>`};
S.fisek={ad:'Fişek kesiti',w:400,h:190,p:{kapsul:[50,95,'u'],barut:[130,95,'u'],cekirdek:[290,95,'u'],kovan:[150,129,'d'],alev:[62,95,'d'],dip:[42,122,'d'],gomlek:[300,78,'d'],kursun:[270,100,'d']},
 c:`<path class="br" d="M36 56h12v6h170v66h-170v6H36z"/><path class="ic" d="M68 69h150v52h-150z"/><path class="pw" d="M68 69h146v52h-146z"/>${[...Array(60)].map((_,i)=>`<circle class="pt" cx="${74+(i*37)%136}" cy="${74+(i*23)%43}" r="1.700"/>`).join('')}<path class="ig" d="M36 84h18v22h-18z"/><path class="or" d="M54 91h14v8h-14z"/><path class="cu" d="M212 69h48q62 4 74 26-12 22-74 26h-48z"/><path class="kr" d="M218 75h42q50 4 62 20-12 16-62 20h-42z"/>`};
S.namlu={ad:'Namlunun önden görünüşü ve boyuna kesiti',w:400,h:220,p:{set:[80,74,'u'],yiv:[101,74,'u'],yivset:[101,74,'u'],cap:[80,108,'d'],hatve:[285,62,'u'],rayyur:[272,108,'d'],agiz:[180,90,'u']},
 c:`<circle class="nm" cx="80" cy="108" r="62"/><circle class="ic" cx="80" cy="108" r="40"/>${[0,60,120,180,240,300].map(a=>`<path class="nm" d="M70 66h20v14h-20z" transform="rotate(${a} 80 108)"/>`).join('')}<path class="mr" d="M54 108H106"/><path class="mk" d="M54 108l8-5v10zM106 108l-8-5v10z"/>
 <path class="nm" d="M172 74H390V142H172Z"/><path class="ic" d="M172 86H390V130H172Z"/><path class="yl" d="M180 108q26-44 52 0t52 0 52 0 52 0"/><path class="cz" d="M180 108q26 44 52 0t52 0 52 0 52 0"/><path class="cu" d="M296 88h-26q-22 6-26 20 4 14 26 20h26z"/><path class="cr" d="M268 90l12 36M280 89l12 38M257 95l10 28"/><path class="mr" d="M233 62H337"/><path class="mk" d="M233 62l8-5v10zM337 62l-8-5v10z"/><path class="cz" stroke-dasharray="3 3" d="M233 62v46M337 62v46"/>`};
S.sarjor={ad:'Şarjörün parçaları',w:400,h:230,p:{tup:[60,60,'u'],sarjor:[45,120,'u'],gerdel:[190,62,'u'],syay:[190,130,'d'],kilit:[290,118,'d'],kapak:[340,170,'d'],fisekler:[82,60,'u']},
 c:`<path class="mg" d="M40 44h70v138h-70z"/><path class="ic" d="M47 50h56v126h-56z"/>${[54,71,88,105].map(y=>fisek(52,y,1.15)).join('')}<path class="ig" d="M49 122h52v8h-30v8h-10v-8h-12z"/><path class="ya" d="${zigD(58,134,36,36,8)}"/><path class="ko" d="M36 182h78v10h-78z"/>
 <path class="ig" d="M160 54h62v14h-34v16h-14v-16h-14z"/><path class="ya" d="${zigD(168,92,44,86,11)}"/><path class="or" d="M264 110h52v14h-52z"/><circle class="ci" cx="290" cy="117" r="4"/><path class="ko" d="M296 164h88v13h-88z"/>`};
S.toplu={ad:'Toplu tabanca (revolver)',w:400,h:270,p:{arpacik:[52,62,'u'],namlu:[90,82,'u'],top:[200,72,'u'],topyuva:[204,100,'u'],yildiz:[243,98,'u'],topkilit:[214,132,'d'],horoz:[290,72,'r'],igne:[268,92,'r'],tetik:[196,164,'d'],korkuluk:[166,180,'d'],kabza:[318,200,'r'],govde:[262,130,'r']},
 c:`<path class="fr" d="M150 64H268L286 96 300 122Q330 160 352 236L306 250Q290 190 262 162L240 150H150Z"/><path class="nm" d="M40 70H160V94H40Z"/><path class="ic" d="M40 78H160V86H40Z"/><path class="ko" d="M46 58h14v12h-20z"/><path class="fr" d="M80 94h74v14h-74z"/><path class="sl" d="M160 70h76v62h-76z"/>${[74,95,116].map(y=>`<path class="ic" d="M166 ${y}h70v13h-70z"/>`+fisek(190,y+.8,.95)).join('')}<path class="ig" d="M237 88h5v-8h4v8h8v20h-8v8h-4v-8h-5z"/><path class="ko" d="M206 132h16v9h-16z"/><path class="ko" d="M276 112l0-24q2-18 18-26l6 8q-10 8-8 22l2 22z"/><path class="ig" d="M256 90h20v5h-20z"/><path class="cb" d="M160 150q-4 40 24 40h20q28 0 32-36"/><path class="ko" d="M192 150h12q0 18-10 28l-7-4q7-10 5-24z"/>`};
S.mp5={ad:'MP-5 makineli tabanca',w:400,h:230,p:{arpacik:[52,74,'u'],kurma:[92,74,'u'],namlu:[36,100,'u'],govde:[215,86,'u'],mekanizma:[186,98,'u'],gez:[258,70,'u'],dipcik:[350,104,'u'],elkundak:[108,112,'d'],sarjor:[158,180,'d'],secici:[240,128,'d'],kabzatetik:[262,170,'r'],yatak:[160,98,'u'],igne:[196,98,'d']},
 c:`<path class="nm" d="M22 95H70V105H22Z"/><path class="fr" d="M44 78h110v12h-110z"/><path class="or" d="M84 70h16v10h-16z"/><circle class="cb" cx="52" cy="72" r="10"/><path class="ko" d="M50 68h4v12h-4z"/><path class="ko" d="M62 92h84v30h-72q-12 0-12-12z"/><path class="sl" d="M146 78H290V118H146Z"/><path class="ic" d="M152 90h100v16h-100z"/>${fisek(150,92,.9)}<path class="nm" d="M188 91h56v14h-56z"/><path class="ig" d="M188 96.500h30v3h-30z"/><circle class="ko" cx="258" cy="72" r="8"/><path class="mg" d="M142 118h32q0 50-18 88l-30-9q16-34 16-79z"/><path class="fr" d="M196 118H288V130H274L292 184 262 190 246 142H236Q234 162 214 162H200Q190 158 192 142H196Z"/><path class="bos" d="M200 142h28q-1 12-14 12h-8q-6-2-6-12z"/><path class="ko" d="M212 134h7q0 9-5 14l-4-2q3-5 2-12z"/><circle class="or" cx="240" cy="128" r="6"/><path class="cr" d="M240 128l-14 0"/><path class="fr" d="M290 86H372V152H352Q344 124 290 112Z"/>`};
S.harbi={ad:'Bakım malzemeleri',w:400,h:150,p:{harbi:[110,66,'u'],firca:[196,66,'u'],bez:[272,70,'u'],yag:[354,70,'u']},
 c:`<path class="or" d="M20 58h44v16h-44z"/><path class="nm" d="M64 63h110v6h-110z"/><path class="ig" d="M174 58h44v16h-44z"/><path class="cz" d="M180 52v28M188 52v28M196 52v28M204 52v28M212 52v28"/><path class="ic" d="M246 52q26 12 52 0-6 22 0 44-26-10-52 0 8-22 0-44z"/><path class="sl" d="M338 58h32v52h-32z"/><path class="ko" d="M348 42h12v16h-12z"/>`};
const PS={};for(const s in S)for(const p in S[s].p)(PS[p]=PS[p]||[]).push(s);
const diz=(a,k,lo,hi,g)=>{a.sort((x,y)=>x[k]-y[k]);let p=lo-g;for(const m of a){m.k=Math.max(m[k],p+g);p=m.k}let n=hi+g;for(let i=a.length-1;i>=0;i--){a[i].k=Math.min(a[i].k,n-g);n=a[i].k}};
function sahne(s,M){
  const A=S[s],P=M.map(([h,p,o])=>({h,x:A.p[p][0],y:A.p[p][1],t:A.p[p][2],o}));const u=P.filter(m=>m.t==='u'),d=P.filter(m=>m.t==='d'),r=P.filter(m=>m.t==='r');
  diz(u,'x',16,384,29);diz(d,'x',16,s==='tabanca'?236:s==='toplu'?270:384,29);diz(r,'y',46,A.h-16,29);
  const yd=s==='tabanca'?226:s==='toplu'?226:A.h-14,V=[...u.map(m=>[m,m.k,16]),...d.map(m=>[m,m.k,yd]),...r.map(m=>[m,384,m.k])];
  return `<svg class="sl-svg" viewBox="0 ${u.length?0:s==='harbi'?0:42} ${A.w} ${A.h-(u.length||s==='harbi'?0:42)}" role="img" aria-label="${A.ad}">${A.c}${V.map(([m,x,y])=>`<g class="im${m.o===1?'d':m.o===2?'n':'y'}"><path d="M${x} ${y}L${m.x} ${m.y}" class="hl"/><path d="M${x} ${y}L${m.x} ${m.y}"/><circle cx="${m.x}" cy="${m.y}" r="3.500"/><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y+5}">${m.h}</text></g>`).join('')}</svg><small>${A.ad}</small>`;
}
// işaretleri sahnelere dağıtır; mp5/toplu gibi özel sahne istenirse z ile verilir
window.cizim=(M,z)=>{
  const G={};const sj=M.filter(m=>['gerdel','syay','kilit','kapak','tup'].includes(m[1])).length;
  for(const m of M){const a=PS[m[1]]||[];let s=z&&a.includes(z)?z:a.find(x=>x!=='toplu'&&x!=='mp5')||a[0];if(sj>1&&a.includes('sarjor'))s='sarjor';if(s)(G[s]=G[s]||[]).push(m)}
  return Object.entries(G).map(([s,m])=>sahne(s,m)).join('');
};
window.CIZ=S;
const T=(x,y,t,c='')=>`<text class="tx ${c}" x="${x}" y="${y}">${t}</text>`;
const adam=(x,y)=>`<circle class="ko" cx="${x}" cy="${y-30}" r="8"/><path class="ko" d="M${x-7} ${y-20}h14v26h-14z"/><path class="kl" d="M${x+5} ${y-14}h20"/><path class="ko" d="M${x+22} ${y-18}h13v5h-9v6h-4z"/><path class="kl" d="M${x-4} ${y+6}l-6 24M${x+4} ${y+6}l6 24"/>`;
window.RESIM={
 poligon:`<svg class="sl-svg" viewBox="0 0 400 230" role="img" aria-label="Poligon düzeni"><path class="sl" d="M4 40h112v140h-112z"/><path class="ic" d="M116 40h196v140h-196z"/><path class="or" d="M312 40h84v140h-84z"/>${adam(40,120)}${adam(136,120)}<path class="mr" d="M116 32v156"/><path class="mr" stroke-dasharray="6 5" d="M175 104h130"/><circle class="fr" cx="318" cy="104" r="26"/><circle class="ic" cx="318" cy="104" r="16"/><circle class="ig" cx="318" cy="104" r="6"/>${T(60,204,'Hazırlık hattı')}${T(60,221,'silah boş','k')}${T(150,24,'Atış hattı')}${T(214,204,'Atış alanı')}${T(214,221,'komutsuz girilmez','k')}${T(350,204,'Hedef hattı')}${T(350,221,'arkası boş','k')}</svg>`,
 aci:`<svg class="sl-svg" viewBox="0 0 400 220" role="img" aria-label="Dinlenirken namlu yere 45 derece"><path class="cz" d="M20 200h360"/><circle class="ko" cx="120" cy="42" r="17"/><path class="ko" d="M104 62h32v68h-32z"/><path class="kl k6" d="M112 130l-10 68M128 130l12 68"/><path class="kl k6" d="M130 74l52 40"/><path class="fr" d="M180 104l34 34-9 9-22-22-10 12-9-9z"/><path class="mr" d="M212 142l58 58"/><path class="mk" d="M270 200l-4-12-8 8z"/><path class="cz" stroke-dasharray="5 4" d="M212 142h96"/><path class="yl" d="M252 142q0 16-12 28"/>${T(292,172,'45°','b')}${T(300,130,'yere paralel çizgi','k')}</svg>`,
 bogum:`<svg class="sl-svg" viewBox="0 0 400 200" role="img" aria-label="Tetik parmağın birinci boğumuyla ezilir"><path class="cu" d="M10 70h170q34 2 34 26t-34 26h-170z"/><path class="cr" d="M118 72v48M56 72v48"/><path class="ko" d="M160 20h16q4 60-10 124l-14-5q14-60 8-119z"/><path class="mr" d="M170 164H70"/><path class="mk" d="M70 164l12-7v14z"/>${T(150,60,'','k')}${T(300,60,'1. boğumun','')}${T(300,78,'etli kısmı','')}<path class="mr" d="M256 72L180 92"/>${T(120,190,'Tetik düz geriye, yavaş yavaş ezilir')}</svg>`};
// Ateşleme döngüsü: hareketli parçalar CSS ile data-n adımına göre kayar (.dg)
window.DONGU={
 bas:{atesleme:0,igne:1,tirnak:4,yay:4,kurs:3,rampa:6,hazne:6,dolmaz:6,surgu:4,tutucu:6,tertibat:0,ana:0,hareket:1,tur:0},
 adim:[['Silah hazır','Fişek yatakta, horoz kurulu, sürgü kapalı.'],['Tetik ezilir','Tetik düzeni horozu serbest bırakır, horoz iğneye çarpar.'],['İğne kapsüle vurur','Kapsül barutu tutuşturur. Gaz basıncı oluşur.'],['Çekirdek çıkar','Gaz çekirdeği namluda iter. Yiv ve set onu döndürür.'],['Sürgü geri gider','Tırnak boş kovanı yataktan çeker, horoz yeniden kurulur, yay sıkışır.'],['Kovan atılır','Kovan çıkarıcıya çarpar, kovan atma boşluğundan dışarı fırlar.'],['Yay sürgüyü iter','Sürgü öne giderken üstteki fişeği rampadan yatağa sürer. Tetik bırakılınca silah yine hazırdır.']],
 svg:`<svg class="sl-svg" viewBox="0 20 400 280" role="img" aria-label="Tabancanın ateşleme döngüsü"><path class="fr" d="M70 122H336L346 140 341 158 371 288H282L254 176H242Q240 194 222 194H182Q166 194 165 176V142H78Q70 138 70 122Z"/><path class="bos" d="M174 146h60l4 24q0 14-16 14h-36q-12 0-12-14z"/>
 <path class="yv" d="M243 136H309L352 288H285Z"/><g transform="translate(250 138) skewX(15)"><path class="mg" d="M0 0h52v140h-52z"/><g class="d-mg">${[21,38,55].map(y=>fisek(4,y,1.05)).join('')}<path class="ig" d="M3 72h44v9h-26v9h-9v-9h-9z"/></g><g class="d-my"><path class="ya" d="${zigD(12,90,30,38,9)}"/></g><path class="ko" d="M-3 140h58v9h-58z"/></g>
 <g class="d-ho"><path class="ko" d="M330 130l4-28q2-18 14-22l6 8q-9 8-7 22l2 20z"/></g><circle class="ci" cx="338" cy="127" r="3.500"/>
 <g class="d-su"><path class="sl" d="M48 70H214V78H262V70H334V122H48Z"/><path class="ic" d="M56 80H258V86H250V122H56Z"/><path class="cz" d="M312 76v38M318 76v38M324 90v24"/><path class="ko" d="M58 58h9l2 12H56zM302 58h5v5h5v-5h5v12h-15z"/><path class="ic" d="M253 90h70v10h-70z"/><g class="d-ig"><path class="ig" d="M253 93.500h66v3h-66z"/></g></g>
 <path class="nm" d="M40 84H206V106H40Z"/><path class="ic" d="M40 90.500H206V99.500H40Z"/><path class="nm" d="M206 80H248V110H206Z"/><path class="ic" d="M208 86.500H248V103.500H208Z"/><path class="ig" d="M242 110h7l10 12h-17z"/>
 <g class="d-ya"><path class="ya" d="${zig(62,109,136,11,26)}"/></g>
 <g class="d-ye">${fisek(0,0,1)}</g>
 <g class="d-ko"><path class="br" d="M223 88.500h24v12h-24z"/><path class="br" d="M247 87.500h3v14h-3z"/></g><g class="d-al"><path class="or" d="M224 89.500h22v10h-22z"/></g>
 <g class="d-ce"><path class="cu" d="M223 89.500h-6q-7 2-8 5 1 3 8 5h6z"/></g><g class="d-pa"><path class="or" d="M38 95l-10-9 4 7-20-4 14 6-14 6 20-4-4 7z"/></g>
 <g class="d-su"><path class="ig" d="M249 79h22v7h-17v5h-5z"/></g>
 <g class="d-te"><path class="ko" d="M200 142h12q-2 18-10 32l-7-3q7-14 5-29z"/></g></svg>`};
}

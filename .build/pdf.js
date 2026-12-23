(function(PAGE){
/* Tlacidlo "Stiahnuť výsledok v PDF": jednoduchy suhrn vypoctu pre laika (jsPDF + Inter, nacitane az po kliknuti). */
function $(q){return document.querySelector(q)}
function T(x){if(!x)return'';if(typeof x==='string'){var e=$(x);x=e}return x?x.textContent.replace(/\u202f/g,'\u00a0').replace(/[ \t\r\n]+/g,' ').trim().replace(/(\d) (€|%)/g,'$1\u00a0$2'):''}
function vis(el){return !!(el&&(el.offsetWidth||el.offsetHeight||el.getClientRects().length))}
function kpis(sel,lq,vq,nq){return [].slice.call(document.querySelectorAll(sel)).filter(vis).map(function(k){
  var l=lq?k.querySelector(lq):k.firstElementChild,v=k.querySelector(vq),n=nq?k.querySelector(nq):k.lastElementChild;
  return {l:T(l),v:T(v),n:n&&n!==v&&n!==l?T(n):''}}).filter(function(k){return k.l&&k.v&&k.v!=='–'})}
function kv(sel){var o=[];[].slice.call(document.querySelectorAll(sel+' dt')).forEach(function(dt){var dd=dt.nextElementSibling;if(vis(dt)&&dd)o.push([T(dt),T(dd)])});return o}
function svgBy(sel){return [].slice.call(document.querySelectorAll(sel)).filter(vis)[0]}
function V(id){var e=document.getElementById(id);if(!e||e.value==='')return null;var n=parseFloat(String(e.value).replace(/[\s\u00a0\u202f]/g,'').replace(',','.'));return isNaN(n)?null:n}
function N(n){return n==null?'':n.toLocaleString('sk-SK',{maximumFractionDigits:2})}
function key(l,id,u){var n=V(id);return n==null?null:[l,N(n)+(u?' '+u:'')]}
function yrs(id){var n=V(id);return n==null?'':(n===1?'rok':n<5?'roky':'rokov')}
function pick(a,ix){return ix.map(function(i){return a[i]}).filter(function(k){return k&&k.v&&!/^0\s*€?$/.test(k.v)})}
var P={
 'hypoteka.html':{
  what:'Ukážka, čo sa stane, keď popri hypotéke budete každý mesiac odkladať malú sumu do investície. Investícia rastie, dlh klesá a v určitom bode môžete investíciou splatiť hypotéku naraz.',
  lead:function(){return T('#hero')},
  kpi:function(){return pick(kpis('.kpis .kpi','span','.big','em'),[0,1,3])},
  chart:'#svg',
  tips:['Výnos investície nie je zaručený. Počítame s dlhodobým priemerom, skutočnosť môže byť lepšia aj horšia.','Peniaze v investícii zostávajú vaše, takže slúžia aj ako rezerva na nečakané výdavky.'],
  keys:function(){return [key('Hypotéka','P_n','€'),key('Úrok','r_n','%'),key('Doba','n_n',yrs('n_n')),key('Investícia','m_n','€ mesačne'),key('Výnos','y_n','% ročne')]}},
 'splatky.html':{
  what:'Prehľad, koľko budete mesačne splácať a ako vám splátky navyše skrátia splácanie a ušetria úroky.',
  lead:function(){var k=kpis('#kpis .kpi','.l','.big','.s'),o=[];if(k[0])o.push('Mesačne splácate '+k[0].v+'.');if(k[1])o.push('Úver budete mať splatený za '+k[1].v.replace(' r. ',' rokov ').replace(/ m\.$/,' mesiacov')+'.');
   if(k[3]&&/[1-9]/.test(k[3].v))o.push('Splátkami navyše ušetríte na úrokoch '+k[3].v+'.');return o.join(' ')},
  kpi:function(){return pick(kpis('#kpis .kpi','.l','.big','.s'),[0,1,3])},
  chart:'#svg',
  tips:['Každé euro splatené navyše zníži dlh hneď, a preto zaplatíte menej úrokov.','Pri hypotéke môžete bez poplatku splatiť navyše do 30 % dlhu ročne a na konci fixácie ľubovoľnú sumu.'],
  keys:function(){var m=V('ME');return [key('Úver','L','€'),key('Úrok','r','%'),key('Doba','Y',yrs('Y')),m?key('Navyše','ME','€ mesačne'):null]}},
 'dochodok.html':{
  what:'Odhad, koľko budete dostávať v dôchodku od štátu a zo sporenia a koľko vám bude chýbať do príjmu, s ktorým chcete žiť.',
  lead:function(){return T('#finding')+'.'},
  kpi:function(){return pick(kpis('.kpis .kpi','span','.big','em'),[2,3,0])},
  chart:'#svg',
  tips:['Sumy sú v dnešných cenách, aby ste ich vedeli porovnať s tým, koľko zarábate dnes.','Chýbajúcu sumu dorovná pravidelné investovanie. Čím skôr začnete, tým menej mesačne stačí.'],
  keys:function(){return [key('Hrubá mzda','w_n','€ mesačne'),key('Želaný dôchodok','tg_n','€ mesačne'),V('m4_n')?key('Vlastná investícia','m4_n','€ mesačne'):null]}},
 'max-hypoteka.html':{
  what:'Odhad, koľko vám banka môže požičať na bývanie podľa vášho príjmu a pravidiel Národnej banky Slovenska.',
  lead:function(){return 'Banka vám môže požičať najviac '+T('#r-max')+'.'},
  kpi:function(){return [{l:'Banka požičia najviac',v:T('#r-max'),n:''},{l:'Mesačná splátka',v:T('#r-pay'),n:''},{l:'Cena nehnuteľnosti',v:T('#r-prop'),n:'aby stačilo 20 % z vlastných zdrojov'}].filter(function(k){return k.v&&k.v!=='–'})},
  tips:['Banka počíta aj s rezervou pre prípad rastu úrokov, preto môže byť suma nižšia, než by ste čakali.','Zvyčajne treba mať aspoň 20 % ceny nehnuteľnosti z vlastných zdrojov. Konečnú sumu určí banka.'],
  keys:function(){return [key('Čistý príjem','income','€ mesačne'),key('Úrok','rate','%'),key('Doba','years',yrs('years'))]}},
 'investicie.html':{
  what:'Ukážka, kam môže narásť pravidelná mesačná investícia podľa toho, ako odvážne investujete.',
  lead:function(){var t=T('#resTitle').split('·').map(function(x){return x.trim()});return 'Ak budete investovať '+(t[0]||'')+' počas '+(t[1]||'')+', môžete mať približne '+T('#kMid')+'.'},
  kpi:function(){return [{l:'Vložíte spolu',v:T('#kDep'),n:''},{l:'Očakávaná hodnota',v:T('#kMid'),n:''},{l:'Horší až lepší scenár',v:T('#kLo')+' – '+T('#kHi'),n:''}]},
  chart:'svg[aria-label^="Projekcia"]',
  tips:['Výnos nie je zaručený a hodnota investície môže kolísať. Preto sa oplatí investovať dlhodobo.','Čím dlhšie investujete, tým viac pre vás pracuje „úrok z úroku“.'],
  keys:function(){var t=T('#resTitle').split('·').map(function(x){return x.trim()});return [['Mesačne',t[0]],['Doba',t[1]],['Profil portfólia',(t[2]||'').replace('#','č. ')],V('oneoff')?key('Jednorazovo','oneoff','€'):null].filter(function(r){return r&&r[1]})}},
 'nehnutelnost.html':{
  what:'Výpočet, či sa oplatí kúpiť byt na prenájom: koľko vám prinesie a či nájom pokryje splátku hypotéky a náklady.',
  lead:function(){return T('#o-verdict')},
  kpi:function(){var k=kpis('.trio > div','.lab','.big','.sub'),o=[];if(k[0])o.push({l:'Čistý výnos ročne',v:k[0].v,n:'po všetkých nákladoch'});
   kv('#kv').forEach(function(r){if(/Mesačný cashflow/.test(r[0])){var neg=/^[-−]/.test(r[1]);o.push({l:neg?'Mesačne doplácate':'Mesačne vám zostane',v:r[1].replace(/^[-−]\s*/,''),n:'po splátke, nákladoch a dani'})}});
   if(k[2])o.push({l:'Výnos z vlastných peňazí',v:k[2].v,n:'ročne'});return o},
  tips:['Čistý výnos už zohľadňuje správu, opravy, poistenie a dane.','K výnosu z nájmu sa pridáva aj rast ceny bytu. Ten však nie je zaručený.'],
  keys:function(){return [key('Cena bytu','price','€'),key('Vlastné zdroje','own','€'),V('rent')&&$('#rent').offsetWidth?key('Nájom','rent','€ mesačne'):null,key('Úrok','rate','%')]}},
 'nehnutelnost-vs-etf.html':{
  what:'Porovnanie dvoch ciest s rovnakými peniazmi: kúpiť byt na prenájom s hypotékou, alebo tie isté peniaze investovať do ETF (fondu, ktorý naraz kupuje akcie stoviek firiem).',
  lead:function(){return T('#hero')},
  kpi:function(){return pick(kpis('.kpis .kpi','span','.big','em'),[0,1,3])},
  chart:'#svg',
  tips:['ETF nevyžaduje starosť o nájomníkov ani opravy a peniaze z neho viete vybrať kedykoľvek.','Výsledok ovplyvní najmä rast cien bytov, výška nájmu a výnos ETF. Ani jedno nie je zaručené.'],
  keys:function(){return [key('Cena bytu','C_n','€'),key('Vlastné peniaze','O_n','€'),key('Nájom','N_n','€ mesačne'),key('Výnos ETF','y_n','% ročne'),key('Porovnanie po','H_n',yrs('H_n'))]}}
};
var C=P[PAGE];if(!C)return;
function load(src){return new Promise(function(ok,ko){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
var base=(function(){var s=document.currentScript;return './lib/'})();
var PROPS=['fill','stroke','stroke-width','stroke-dasharray','stroke-linecap','stroke-linejoin','opacity','fill-opacity','stroke-opacity','font-size','font-weight','text-anchor','dominant-baseline','display','visibility','paint-order'];
function legend(s){var e=s,g=null;while(e&&e!==document.body){g=e.querySelector&&e.querySelector('.legend');if(g&&vis(g))break;g=null;e=e.parentElement}if(!g)return [];
 var o=[];[].slice.call(g.children).forEach(function(sp){var i=sp.querySelector('i,b,span');if(!i)return;var cs=getComputedStyle(i),c=cs.backgroundColor,mm=c.match(/[\d.]+/g);if(mm&&mm.length>3&&+mm[3]<0.4){c=cs.borderTopColor;mm=c.match(/[\d.]+/g)}
  if(mm)o.push({t:T(sp),c:mm.slice(0,3).map(Number)})});return o}
function fixSize(){return new Promise(function(ok){if(!C.chart)return ok(null);var s=svgBy(C.chart);if(!s)return ok(null);var r=s.getBoundingClientRect();
 if(r.height/r.width<0.6)return ok(null);var o={h:s.style.height,mh:s.style.maxHeight,mnh:s.style.minHeight};s.style.height=Math.round(r.width*0.48)+'px';s.style.maxHeight='none';s.style.minHeight='0';
 redraw();setTimeout(function(){var u=function(){s.style.height=o.h;s.style.maxHeight=o.mh;s.style.minHeight=o.mnh;redraw()},bb;try{bb=s.getBBox()}catch(e){}
 if(bb&&bb.y+bb.height>s.clientHeight+4){u();setTimeout(function(){ok(null)},250)}else ok(u)},250)})}
function redraw(){window.dispatchEvent(new Event('resize'));var i=[].slice.call(document.querySelectorAll('input[type=range]')).filter(vis)[0];if(i){i.dispatchEvent(new Event('input',{bubbles:true}))}}
function chartPng(){return new Promise(function(ok){try{
 if(!C.chart)return ok(null);var s=svgBy(C.chart);if(!s)return ok(null);var r=s.getBoundingClientRect();if(r.width<50)return ok(null);
 var H=document.documentElement,old=H.getAttribute('data-theme');H.setAttribute('data-theme','light');
 var c=s.cloneNode(true),a=[s].concat([].slice.call(s.querySelectorAll('*'))),b=[c].concat([].slice.call(c.querySelectorAll('*')));
 a.forEach(function(e,i){var cs=getComputedStyle(e),st='';PROPS.forEach(function(p){st+=p+':'+cs.getPropertyValue(p)+';'});b[i].setAttribute('style',st+'font-family:Inter,Helvetica,Arial,sans-serif')});
 var lg=legend(s);if(old===null)H.removeAttribute('data-theme');else H.setAttribute('data-theme',old);
 c.setAttribute('xmlns','http://www.w3.org/2000/svg');c.setAttribute('width',r.width);c.setAttribute('height',r.height);
 var img=new Image();img.onload=function(){try{var k=2,cv=document.createElement('canvas');cv.width=r.width*k;cv.height=r.height*k;var g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(img,0,0,cv.width,cv.height);
  ok({u:cv.toDataURL('image/png'),w:r.width,h:r.height,lg:lg})}catch(e){ok(null)}};img.onerror=function(){ok(null)};
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(c));
}catch(e){ok(null)}})}
var NAVY=[11,42,91],BLUE=[29,95,191],RED=[210,38,48],INK=[30,41,59],MUTED=[100,116,139],LINE=[214,224,238],TINT=[236,242,251];
function build(png){
 var J=window.jspdf.jsPDF,d=new J({unit:'mm',format:'a4'}),W=210,M=16,CW=W-2*M,y=0,BOT=297-22;
 d.addFileToVFS('Inter-R.ttf',KFONTS.r);d.addFont('Inter-R.ttf','Inter','normal');d.addFileToVFS('Inter-B.ttf',KFONTS.b);d.addFont('Inter-B.ttf','Inter','bold');
 var title=document.title.replace(/\s*[|–-]\s*Mgr\..*$/,'').trim(),now=new Date(),ds=now.getDate()+'. '+(now.getMonth()+1)+'. '+now.getFullYear();
 d.setProperties({title:title+' – váš prepočet',author:'Mgr. Ivor Kundrik',creator:'Mgr. Ivor Kundrik',subject:'Orientačný prepočet',keywords:''});
 function f(sz,b,col){d.setFont('Inter',b?'bold':'normal');d.setFontSize(sz);d.setTextColor.apply(d,col||INK)}
 function lh(sz){return sz*0.3528*1.38}
 function need(h){if(y+h>BOT){d.addPage();y=M+4}}
 function para(t,sz,b,col,x,w){if(!t)return;f(sz,b,col);var L=d.splitTextToSize(t,w||CW);L.forEach(function(l){need(lh(sz));d.text(l,x||M,y+lh(sz)*0.75);y+=lh(sz)})}
 function head(t){need(16);y+=5;f(12.5,1,NAVY);d.text(t,M,y+4.5);y+=7.5;d.setDrawColor.apply(d,BLUE);d.setLineWidth(0.6);d.line(M,y,M+14,y);y+=4}
 // hlavicka
 d.setFillColor.apply(d,NAVY);d.rect(0,0,W,34,'F');d.setFillColor.apply(d,RED);d.rect(0,34,W,1.2,'F');
 f(19,1,[255,255,255]);d.text(d.splitTextToSize(title,CW-50)[0],M,15);
 f(10,0,[205,219,240]);d.text('Váš prepočet z '+ds,M,23);
 var who=T('#klient')||(($('#klient')||{}).value||'');if(who){d.text('Pre: '+who,M,28.5)}
 f(9.5,1,[255,255,255]);d.text('Mgr. Ivor Kundrik',W-M,15,{align:'right'});f(8.5,0,[205,219,240]);d.text('Financial Advisor',W-M,20,{align:'right'});d.text('+421 908 844 237',W-M,25,{align:'right'});
 y=44;
 // o co ide
 f(10.5,0);para(C.what,10.5,0,INK);y+=4;
 // co z toho mate
 var lead=C.lead()||'';
 if(lead){f(15,1);var L1=d.splitTextToSize(lead,CW-12),h=10+L1.length*lh(15)+3;
  d.setFillColor.apply(d,TINT);d.roundedRect(M,y,CW,h,2.5,2.5,'F');d.setFillColor.apply(d,BLUE);d.rect(M,y,1.6,h,'F');
  f(8,1,BLUE);d.text('ČO Z TOHO MÁTE',M+6,y+6);var yy=y+9;f(15,1,NAVY);L1.forEach(function(l){d.text(l,M+6,yy+lh(15)*0.75);yy+=lh(15)});y+=h+5}
 // max 3 cisla vedla seba
 var K=(C.kpi?C.kpi():[]).slice(0,3);
 if(K.length){var g=4,cw=(CW-g*(K.length-1))/K.length,hs=K.map(function(k){f(8.5,0);var a=d.splitTextToSize(k.l,cw-8).length,n=k.n?d.splitTextToSize(k.n,cw-8).length:0;return 6+a*lh(8.5)+lh(14)+1+n*lh(8)+3}),h=Math.max.apply(null,hs);
  K.forEach(function(k,j){var x=M+j*(cw+g),yy=y+5;d.setDrawColor.apply(d,LINE);d.setLineWidth(0.3);d.setFillColor(255,255,255);d.roundedRect(x,y,cw,h,2,2,'FD');
   f(8.5,0,MUTED);d.splitTextToSize(k.l,cw-8).forEach(function(l){d.text(l,x+4,yy+lh(8.5)*0.6);yy+=lh(8.5)});
   f(14,1,NAVY);yy+=1;d.text(d.splitTextToSize(k.v,cw-6)[0],x+4,yy+lh(14)*0.7);yy+=lh(14)+1;
   if(k.n){f(8,0,MUTED);d.splitTextToSize(k.n,cw-8).forEach(function(l){d.text(l,x+4,yy+lh(8)*0.6);yy+=lh(8)})}});
  y+=h+6}
 // graf (ak sa zmesti na stranu)
 if(png){var avail=BOT-y-84,gw=CW,gh=gw*png.h/png.w;if(gh>avail-8){gh=avail-8;gw=gh*png.w/png.h}
  if(gh>=38){if(png.lg&&png.lg.length){var lx=M;f(8.5,0,INK);png.lg.forEach(function(it){var w=d.getTextWidth(it.t)+9;if(lx+w>W-M){lx=M;y+=5}d.setFillColor.apply(d,it.c);d.roundedRect(lx,y+0.6,4,2.6,0.6,0.6,'F');d.text(it.t,lx+5.5,y+3.1);lx+=w+3});y+=6}
   d.addImage(png.u,'PNG',M+(CW-gw)/2,y,gw,gh);y+=gh+4}}
 // na co mysliet
 head('Na čo myslieť');
 C.tips.forEach(function(t){f(10,0);var L=d.splitTextToSize(t,CW-6);need(L.length*lh(10)+1.5);d.setFillColor.apply(d,BLUE);d.circle(M+1.3,y+2.2,0.8,'F');
  f(10,0,INK);L.forEach(function(l){d.text(l,M+5,y+lh(10)*0.75);y+=lh(10)});y+=1.5});
 // z coho sme vychadzali (jeden riadok)
 var KS=(C.keys?C.keys():[]).filter(Boolean);if(KS.length){y+=2;f(8.5,0);var ks=KS.map(function(r){return r[0]+': '+r[1]}).join('  ·  ');var KL=d.splitTextToSize('Vychádzali sme z: '+ks,CW);need(KL.length*lh(8.5));f(8.5,0,MUTED);KL.forEach(function(l){d.text(l,M,y+lh(8.5)*0.75);y+=lh(8.5)})}
 // spodny riadok: kontakt (vlavo) + odporucanie s QR (vpravo)
 var url=location.origin+location.pathname,g=4,w1=CW*0.56,w2=CW-w1-g,qs=21;
 f(9,0);var CL=d.splitTextToSize('Pozriem sa na vašu situáciu a navrhnem riešenie na mieru, od hypotéky cez investície po poistenie. Konzultácia je nezáväzná.',w1-12);
 f(8.5,0);var RL=d.splitTextToSize('Pošlite mu túto kalkulačku. Stačí naskenovať QR kód.',w2-qs-10);
 var ch=Math.max(17+CL.length*lh(9)+2,qs+6,14+RL.length*lh(8.5)+6);need(ch+6);y+=5;
 d.setFillColor.apply(d,NAVY);d.roundedRect(M,y,w1,ch,2.5,2.5,'F');
 f(12,1,[255,255,255]);d.text('Chcete to prebrať?',M+6,y+8);
 f(9,0,[220,230,245]);CL.forEach(function(l,i){d.text(l,M+6,y+13.5+i*lh(9))});
 f(9,1,[255,255,255]);d.text('+421 908 844 237  ·  kundrikivor@ovbmail.eu',M+6,y+ch-4.5);
 var x2=M+w1+g;d.setDrawColor.apply(d,LINE);d.setLineWidth(0.3);d.setFillColor.apply(d,TINT);d.roundedRect(x2,y,w2,ch,2.5,2.5,'FD');
 try{var q=qrcode(0,'M');q.addData(url);q.make();var nq=q.getModuleCount(),ms=qs/nq,qx=x2+w2-qs-3,qy=y+(ch-qs)/2;d.setFillColor(255,255,255);d.rect(qx-1,qy-1,qs+2,qs+2,'F');d.setFillColor.apply(d,NAVY);
  for(var r=0;r<nq;r++)for(var c=0;c<nq;c++)if(q.isDark(r,c))d.rect(qx+c*ms,qy+r*ms,ms+0.02,ms+0.02,'F');d.link(qx,qy,qs,qs,{url:url})}catch(e){}
 f(10,1,NAVY);d.text(d.splitTextToSize('Poznáte niekoho, komu by to pomohlo?',w2-qs-10),x2+5,y+8);
 f(8.5,0,INK);RL.forEach(function(l,i){d.text(l,x2+5,y+8+2*lh(10)+i*lh(8.5))});y+=ch+4;
 // pata na kazdej strane
 var n=d.getNumberOfPages();for(var p=1;p<=n;p++){d.setPage(p);d.setDrawColor.apply(d,LINE);d.setLineWidth(0.3);d.line(M,297-16,W-M,297-16);
  f(7,0,MUTED);d.text(d.splitTextToSize('Výpočet je orientačný. Vychádza zo zadaných údajov a predpokladov, nie je ponukou ani investičným odporúčaním a výnosy z investícií nie sú zaručené. Mgr. Ivor Kundrik, Financial Advisor · +421 908 844 237 · kundrikivor@ovbmail.eu',CW-18),M,297-12);
  d.text(p+' / '+n,W-M,297-12,{align:'right'})}
 var fn=title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_|_$/g,'')+'_'+now.toISOString().slice(0,10)+'.pdf';
 d.save(fn)}

/* Upozornenie Ivorovi emailom (Web3Forms) + nepovinny kontakt so suhlasom. Bez kluca je vypnute. */
var W3KEY='82e24aaf-685a-42f5-b4a4-e6e42299f267';
function cname(){var k=$('#klient');return location.hash.indexOf('#k-')===0&&k?k.value.trim():''}
function summary(){var o=[];try{var l=C.lead();if(l)o.push(l);(C.kpi?C.kpi():[]).slice(0,3).forEach(function(k){o.push(k.l+': '+k.v)})}catch(e){}return o.join('\n')}
function inputsLine(){try{return (C.keys?C.keys():[]).filter(Boolean).map(function(r){return r[0]+': '+r[1]}).join(' · ')}catch(e){return''}}
function send(o){if(!W3KEY)return Promise.resolve(false);try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'pdf/'+PAGE.replace('.html',''),title:'PDF',event:true})}catch(e){}
 o.access_key=W3KEY;o.subject=o._subject;delete o._subject;o.from_name='Kalkulačky – web';o['Kalkulačka']=document.title;var cn=cname();if(cn)o['Klient (z vášho odkazu)']=cn;o['Odkaz na výpočet']=location.href;o['Čas']=new Date().toLocaleString('sk-SK');
 return fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(o)}).then(function(r){return r.ok}).catch(function(){return false})}
function notify(){if(location.hash==='#poradca')return;var cn=cname();send({_subject:'Stiahnuté PDF: '+document.title+(cn?' – '+cn:''),'Výsledok':summary(),'Zadané hodnoty':inputsLine(),'Kontakt':cn?'klient z vášho odkazu':'nezadaný'})}
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
function lead(btn,cta){if(!W3KEY)return;var box=btn.closest('.kcta')||document.body,old=box.querySelector('.klead');if(old){if(cta){old.querySelector('b').textContent='Ozvem sa vám';var i=old.querySelector('[name=kontakt]');if(i)i.focus()}return}
 var f=document.createElement('form');f.className='klead';if(cta)f.dataset.cta='1';f.noValidate=true;
 f.innerHTML=(cta?'<b>Ozvem sa vám</b><span>Nechajte mi kontakt a ozvem sa s riešením na mieru. Konzultácia je nezáväzná.</span>':'<b>PDF je stiahnuté. Chcete, aby som vám výsledok vysvetlil?</b><span>Nechajte mi kontakt a ozvem sa vám. Je to nepovinné a nezáväzné.</span>')+
  '<div class="kf"><input name="meno" autocomplete="name" placeholder="Meno" aria-label="Meno"><input name="kontakt" autocomplete="tel" placeholder="Telefón alebo email" aria-label="Telefón alebo email"></div>'+
  '<label class="ks"><input type="checkbox" name="suhlas"> Súhlasím, aby ma Mgr. Ivor Kundrik kontaktoval ohľadom tohto výpočtu. Údaje použije len na tento účel a na požiadanie ich vymaže.</label>'+
  '<div class="kr"><button type="submit" class="kbtn">Ozvite sa mi</button><button type="button" class="kx">Nie, ďakujem</button></div><p class="km" aria-live="polite"></p>';
 box.appendChild(f);var m=f.querySelector('.km');if(cname())f.meno.value=cname();if(cta)setTimeout(function(){f.kontakt.focus()},50);
 f.querySelector('.kx').addEventListener('click',function(){f.remove()});
 f.addEventListener('submit',function(ev){ev.preventDefault();var k=f.kontakt.value.trim(),n=f.meno.value.trim();
  if(!k){m.textContent='Doplňte prosím telefón alebo email.';f.kontakt.focus();return}
  if(!f.suhlas.checked){m.textContent='Prosím, potvrďte súhlas, aby som vás mohol kontaktovať.';return}
  m.textContent='Odosielam…';send({_subject:(f.dataset.cta?'Žiadosť o konzultáciu: ':'Nový kontakt z kalkulačky: ')+(n||k),'Meno':n,'Kontakt':k,'Súhlas':'áno, '+new Date().toLocaleString('sk-SK'),'Výsledok':summary(),'Zadané hodnoty':inputsLine()}).then(function(ok){if(!ok){m.textContent='Nepodarilo sa odoslať. Zavolajte mi prosím na +421 908 844 237.';return}
   f.innerHTML='<b>Ďakujem, ozvem sa vám čo najskôr.</b><span>Ak sa ponáhľate, zavolajte: <a href="tel:+421908844237">+421 908 844 237</a></span>'})})}
var busy=false;
function run(btn){if(busy)return;busy=true;var t=btn.textContent;btn.textContent='Pripravujem PDF…';
 var libs=window.jspdf&&window.KFONTS&&window.qrcode?Promise.resolve():Promise.all([load(base+'jspdf.umd.min.js'),load(base+'kfonts.js'),load(base+'qrcode.js')]);
 var undo=null;libs.then(fixSize).then(function(u){undo=u;return chartPng()}).then(function(png){if(undo)undo();build(png);notify();lead(btn)}).catch(function(e){alert('PDF sa nepodarilo vytvoriť. Skúste to prosím znova.')}).then(function(){busy=false;btn.textContent=t})}
function go(){var box=$('.kcta');var b=document.createElement('button');b.type='button';b.className='kbtn kpdf';b.textContent='Stiahnuť výsledok v PDF';
 b.addEventListener('click',function(){run(b)});
 if(box){var w=document.createElement('div');w.className='kacts';var m=box.querySelector('a.kbtn');box.appendChild(w);w.appendChild(b);if(m)w.appendChild(m);
  if(W3KEY&&m)m.addEventListener('click',function(ev){ev.preventDefault();lead(b,true)});
  if(W3KEY){var ni=document.createElement('small');ni.className='kinfo';var it=function(){ni.textContent=cname()?'Pri stiahnutí PDF sa mi emailom cez službu Web3Forms pošle výsledok, zadané čísla, vaše meno z tohto odkazu a IP adresa, aby som vedel, čo vás zaujíma.':'Pri stiahnutí PDF sa mi emailom cez službu Web3Forms pošle výsledok, zadané čísla a IP adresa, aby som vedel, čo ľudí zaujíma. Meno a kontakt mi necháte, len ak budete chcieť.'};it();document.addEventListener('input',it);window.addEventListener('load',function(){setTimeout(it,600)});box.appendChild(ni)}}
 else{var s=document.createElement('section');s.className='kcta';s.appendChild(b);var ft=document.querySelector('footer:last-of-type');ft?ft.parentNode.insertBefore(s,ft):document.body.appendChild(s)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,0)});else setTimeout(go,10)})(CFG);

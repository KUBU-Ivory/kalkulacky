(function(C){function go(){
var box=document.createElement('section');box.className='kcta';
box.innerHTML='<div><b>Chcete výsledok prebrať?</b><span>Pošlite mi svoje čísla a ozvem sa s riešením na mieru. Alebo zavolajte: <a href="tel:+421908844237">+421 908 844 237</a></span></div><a class="kbtn" href="#">Chcem konzultáciu</a>';
var f=document.querySelector('footer:last-of-type');if(f)f.parentNode.insertBefore(box,f);else document.body.appendChild(box);
function lab(el){var l=el.id&&document.querySelector('label[for="'+el.id+'"]');if(!l)l=el.closest('label');var t='';if(l){var c=l.cloneNode(true);[].forEach.call(c.querySelectorAll('small,em,select,option,input,textarea,.hint,.s'),function(x){x.remove()});t=c.textContent}else t=el.getAttribute('aria-label')||'';
 t=t.replace(el.value,'').replace(/\s+/g,' ').trim();return t.slice(0,60)}
function vis(el){return !!(el.offsetWidth||el.offsetHeight||el.getClientRects().length)}
function txt(q){var e=document.querySelector(q);return e?e.textContent.replace(/\s+/g,' ').trim():''}
box.querySelector('.kbtn').addEventListener('click',function(ev){
 var seen={},lines=[];
 var els=[].slice.call(document.querySelectorAll('input,select'));
 els.sort(function(a,b){return (a.type==='range')-(b.type==='range')});
 els.forEach(function(el){if(!vis(el)&&el.type!=='range')return;if(el.closest('.kcta,.adv,footer'))return;
  if(/^(hidden|button|submit|file|search)$/.test(el.type))return;if(el.id==='klient'||el.id==='link'||/^p_/.test(el.id)||(C.skip&&el.closest(C.skip)))return;
  var v;if(el.type==='checkbox'||el.type==='radio'){if(!el.checked)return;v='áno'}else if(el.tagName==='SELECT'){v=el.options[el.selectedIndex]?el.options[el.selectedIndex].text:el.value}else v=el.value;
  if(v===''||v==null)return;var l=lab(el);if(!l||seen[l])return;seen[l]=1;lines.push('- '+l+': '+v)});
 var res=(C.res||[]).map(function(q){return '- '+(Array.isArray(q)?((q[0].charAt(0)==='='?q[0].slice(1):txt(q[0]))+': '+txt(q[1])):txt(q))}).filter(function(s){return s.length>3});
 var body='Dobrý deň,\n\nprepočítal(a) som si kalkulačku „'+document.title+'“ a chcel(a) by som výsledok prebrať a nájsť riešenie na mieru.\n\n'+(res.length?'Výsledok:\n'+res.join('\n')+'\n\n':'')+'Moje zadané hodnoty:\n'+lines.join('\n')+'\n\nOdkaz: '+location.href+'\n\nMeno:\nTelefón:\n';
 if(body.length>1700)body=body.slice(0,1700)+'…';
 this.href='mailto:kundrikivor@ovbmail.eu?subject='+encodeURIComponent('Konzultácia: '+document.title)+'&body='+encodeURIComponent(body);
});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0)})(CFG);

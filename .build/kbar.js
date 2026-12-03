(function(C){function go(){var a=document.querySelector(C.anchor);if(!a)return;var bar=document.createElement('div');bar.className='kbar';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
function t(q){if(q.charAt(0)==='=')return q.slice(1);var e=document.querySelector(q);return e?e.textContent.replace(/\s+/g,' ').trim():''}
var last='';function upd(){var h=C.items.map(function(i){return t(i[0])+'|'+t(i[1])}).join('#');if(h===last)return;last=h;bar.textContent='';C.items.forEach(function(i){var v=t(i[1]);if(!v)return;var s=document.createElement('span');s.textContent=t(i[0])+' ';var b=document.createElement('b');b.textContent=v;s.appendChild(b);bar.appendChild(s)})}
var vis=true;function chk(){bar.classList.toggle('on',!vis&&scrollY>80)}
new IntersectionObserver(function(en){vis=en[0].isIntersecting;chk()}).observe(a);addEventListener('scroll',chk,{passive:true});
var mo=new MutationObserver(upd);var o={childList:true,characterData:true,subtree:true};mo.observe(a.parentNode||a,o);C.items.forEach(function(i){i.forEach(function(q){if(q.charAt(0)!=='='){var e=document.querySelector(q);if(e)mo.observe(e,o)}})});
document.addEventListener('input',function(){setTimeout(upd,0)});document.addEventListener('change',function(){setTimeout(upd,0)});upd()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else setTimeout(go,0)})(CFG);

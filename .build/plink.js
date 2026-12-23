(function(C){
/* Odkaz pre klienta s menom a cislami (#k-...). Poradca: #poradca (pamata si prehliadac). Klient: #k-<base64url JSON>. */
function $(q){return document.querySelector(q)}
function enc(o){var b=btoa(unescape(encodeURIComponent(JSON.stringify(o))));return b.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function dec(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return JSON.parse(decodeURIComponent(escape(atob(s))))}
function vis(el){return !!(el&&(el.offsetWidth||el.offsetHeight||el.getClientRects().length))}
function nameEl(){var k=$('#klient');if(!k){k=document.createElement('input');k.type='hidden';k.id='klient';document.body.appendChild(k)}return k}
function fields(){return [].slice.call(document.querySelectorAll('input[id],select[id]')).filter(function(el){
 if(el.id==='klient'||el.id==='kk_meno'||el.id==='kk_link'||/^(hidden|button|submit|file)$/.test(el.type))return false;
 if(el.closest('.kcta,footer,.kk_bar'))return false;if(C.skip&&el.closest(C.skip))return false;return true})}
function state(){var o={v:{},c:{}};
 if(C.ls){try{o.ls=localStorage.getItem(C.ls)}catch(e){}}
 else fields().forEach(function(el){if(el.type==='checkbox'||el.type==='radio')o.c[el.id]=el.checked?1:0;else o.v[el.id]=el.value});
 if(C.btn)o.b=C.btn.map(function(q){var b=$(q+'[aria-pressed="true"]');return b?[].indexOf.call(b.parentNode.children,b):-1});
 o.n=($('#kk_meno')||{}).value||'';return o}
function fire(el){['input','change'].forEach(function(t){el.dispatchEvent(new Event(t,{bubbles:true}))})}
function restore(o){
 if(o.n){var k=nameEl();k.value=o.n;fire(k)}
 if(C.ls)return;
 var els=fields();els.forEach(function(el){if(el.id in o.c)el.checked=!!o.c[el.id];else if(el.id in o.v)el.value=o.v[el.id]});
 els.forEach(function(el){if(el.id in o.c||el.id in o.v)fire(el)});
 (C.btn||[]).forEach(function(q,i){var ix=o.b&&o.b[i];if(ix>=0){var p=$(q);var b=p&&p.parentNode.children[ix];if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}});
 (C.after||[]).forEach(function(id){var el=document.getElementById(id);if(el&&el.value)fire(el)})}
var h=location.hash;
if(C.own&&h.indexOf('#k-')===0)return;
if(h.indexOf('#k-')===0){var o=null;try{o=dec(h.slice(3))}catch(e){}
 if(o){var run=function(){restore(o);setTimeout(function(){restore(o)},300)};if(document.readyState==='complete')setTimeout(run,50);else window.addEventListener('load',function(){setTimeout(run,50)})}
 return}
if(h!=='#poradca')return;
function bar(){var d=document.createElement('div');d.className='kk_bar';
 d.innerHTML='<b>Režim poradcu (klient tento pruh nevidí)</b><input id="kk_meno" placeholder="Meno klienta, napr. rodina Nováková" autocomplete="off"><button type="button" id="kk_copy">Kopírovať odkaz</button><a href="#klient">Zobraziť ako klient</a><input id="kk_link" readonly aria-label="Odkaz pre klienta"><span id="kk_msg"></span>';
 document.body.insertBefore(d,document.body.firstChild);
 var k=$('#klient');if(k&&k.value)$('#kk_meno').value=k.value;
 $('#kk_meno').addEventListener('input',function(){var k=$('#klient');if(k&&k.type!=='hidden'){k.value=this.value;fire(k)}});
 $('#kk_copy').addEventListener('click',function(){var url=C.own?$('#link').value:location.origin+location.pathname+'#k-'+enc(state()),l=$('#kk_link');l.value=url;l.style.display='block';
  var ok=function(){$('#kk_msg').textContent='Skopírované. Vložte odkaz klientovi do správy.'};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,function(){l.select();$('#kk_msg').textContent='Podržte prst na odkaze a skopírujte ho.'});else{l.select();try{document.execCommand('copy');ok()}catch(e){}}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
})(CFG);

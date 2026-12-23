import re
import os,sys
SRC='/mnt/project-files/kalkulacky/'
OUT=sys.argv[1]
os.makedirs(OUT,exist_ok=True)
M={'Kalkulacka_hypoteka_vs_rezerva.html':'hypoteka.html','Kalkulacka_splatok_uveru.html':'splatky.html','Kalkulacka_dochodok.html':'dochodok.html','Kalkulacka_nehnutelnost_vs_etf.html':'nehnutelnost-vs-etf.html'}
HEAD='<!doctype html>\n<html lang="sk">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="author" content="Mgr. Ivor Kundrik">\n<meta name="copyright" content="© 2026 Mgr. Ivor Kundrik, všetky práva vyhradené">\n<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n'
FOOT=(
 '<footer style="max-width:1240px;margin:0 auto;padding:20px max(5vw,16px) 36px;font-size:14px;line-height:1.55;border-top:1px solid rgba(127,127,127,.3)">'
 '<div style="display:flex;flex-wrap:wrap;gap:4px 24px;align-items:baseline">'
 '<span><b>Mgr. Ivor Kundrik</b>, Financial Advisor</span>'
 '<span>Mobil: <a href="tel:+421908844237" style="color:inherit">+421 908 844 237</a></span>'
 '<span>Email: <a href="mailto:kundrikivor@ovbmail.eu" style="color:inherit">kundrikivor@ovbmail.eu</a></span>'
 '</div>'
 '<p style="margin:10px 0 0;font-size:13px;opacity:.75;max-width:70em">© 2026 Mgr. Ivor Kundrik. Všetky práva vyhradené. '
 'Kalkulačky vrátane textov, grafickej úpravy a výpočtových postupov sú autorským dielom chráneným zákonom č. 185/2015 Z. z. (Autorský zákon). '
 'Kopírovanie, úprava, šírenie alebo iné použitie bez predchádzajúceho písomného súhlasu autora je zakázané. '
 'Výpočty sú orientačné a nie sú ponukou ani investičným odporúčaním. Stránka meria len anonymnú návštevnosť bez cookies.</p>'
 '</footer>')
OLD_SIG='<span>Pripravil: <b>Mgr. Ivor Kundrik</b>, Financial Advisor</span>'
def addfoot(s):
    s=s.replace(OLD_SIG,'<span></span>')
    if 'Ivor Kundrik. Všetky práva vyhradené' in s: return s
    i=s.rfind('</body>')
    return s[:i]+FOOT+'\n'+s[i:]

# Mobilny pasik s hlavnym vysledkom (kbar.js/kbar.css). Hypoteka ma vlastny pasik v zdroji.
BAR={
 'nehnutelnost-vs-etf.html':{'anchor':'#k_p','items':[['#k_p_l','#k_p'],['#k_e_l','#k_e']]},
 'max-hypoteka.html':{'anchor':'#r-max','items':[['=Banka požičia najviac','#r-max'],['=Splátka','#r-pay']]},
 'splatky.html':{'anchor':'#kpis','items':[['#kpis .kpi:nth-child(1) .l','#kpis .kpi:nth-child(1) .big'],['#kpis .kpi:nth-child(4) .l','#kpis .kpi:nth-child(4) .big']]},
 'nehnutelnost.html':{'anchor':'#o-net','items':[['=Čistý výnos','#o-net'],['=Výnos vlastných zdrojov','#o-coc']]},
 'investicie.html':{'anchor':'#kMid','items':[['=Očakávaný scenár','#kMid'],['=Vložíte','#kDep']]},
 'dochodok.html':{'anchor':'#k_tot','items':[['=Dôchodok spolu','#k_tot'],['#k_gapL','#k_gap']]},
}
import json as _json
_D=os.path.dirname(os.path.abspath(__file__))
def addbar(s,name):
    c=BAR.get(name)
    if not c or "className='kbar'" in s: return s
    js=open(os.path.join(_D,'kbar.js')).read().replace('CFG',_json.dumps(c,ensure_ascii=False))
    css=open(os.path.join(_D,'kbar.css')).read()
    i=s.rfind('</body>')
    return s[:i]+'<style>'+css+'</style><script>'+js+'</script>\n'+s[i:]

# Tlacidlo Chcem konzultaciu (cta.js/cta.css): mailto s hodnotami a vysledkom
RES={'hypoteka.html':['#sb1','#sb2']}
for _k,_v in BAR.items(): RES[_k]=_v['items']
RES['investicie.html']=['#resTitle']+RES['investicie.html']
SKIP={'max-hypoteka.html':'[aria-labelledby="h-hk"]'}
def addcta(s,name):
    if name not in RES or 'class=\'kcta\'' in s or "className='kcta'" in s: return s
    js=open(os.path.join(_D,'cta.js')).read().replace('CFG',_json.dumps({'res':RES[name],'skip':SKIP.get(name)},ensure_ascii=False))
    css=open(os.path.join(_D,'cta.css')).read()
    i=s.rfind('</body>')
    return s[:i]+'<style>'+css+'</style><script>'+js+'</script>\n'+s[i:]

# Tlacidlo Stiahnut vysledok v PDF (pdf.js, kniznice v lib/ sa nacitaju az po kliknuti)
def addpdf(s,name):
    if name not in RES or 'kpdf' in s: return s
    js=open(os.path.join(_D,'pdf.js')).read().replace('(CFG)','('+_json.dumps(name)+')')
    i=s.rfind('</body>')
    return s[:i]+'<script>'+js+'</script>\n'+s[i:]

# Nahlad pri zdielani (Open Graph) + anonymna statistika GoatCounter (bez cookies)
SITE='https://kubu-ivory.github.io/kalkulacky/'
OGD={'index.html':'Hypotéka, investície, byt na prenájom aj dôchodok. Prepočítajte si to a výsledok vám rád vysvetlím.',
 'nehnutelnost-vs-etf.html':'Kúpiť byt na prenájom s hypotékou, alebo rovnaké peniaze investovať do ETF? Porovnanie majetku po rokoch.',
 'hypoteka.html':'O koľko rokov skôr budete bez dlhu, keď popri hypotéke pravidelne investujete.',
 'max-hypoteka.html':'Koľko vám banka môže požičať podľa príjmu a limitov NBS.',
 'splatky.html':'Splátkový plán, mimoriadne splátky a čo sa zmení po konci fixácie.',
 'nehnutelnost.html':'Oplatí sa kúpa bytu na prenájom? Výnos, cashflow a vývoj v čase.',
 'investicie.html':'Kam sa môže dostať pravidelná investícia podľa rizikového profilu.',
 'dochodok.html':'Koľko dostanete od štátu, z II. a III. piliera a koľko vám chýba do želaného príjmu.'}
GC='<script data-goatcounter="https://kundrik-kalkulacky.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>'
import html as _html
def addhead(s,name):
    if 'og:image' in s: return s
    m=re.search(r'<title>(.*?)</title>',s,re.S);t=(m.group(1).strip() if m else 'Finančné kalkulačky')
    d=OGD.get(name,'')
    e=lambda x:_html.escape(x,quote=True)
    tags=('<meta property="og:type" content="website"><meta property="og:locale" content="sk_SK">'
      '<meta property="og:site_name" content="Finančné kalkulačky | Mgr. Ivor Kundrik">'
      '<meta property="og:title" content="'+e(t)+'"><meta property="og:description" content="'+e(d)+'">'
      '<meta property="og:url" content="'+SITE+('' if name=='index.html' else name)+'">'
      '<meta property="og:image" content="'+SITE+'og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
      '<meta name="twitter:card" content="summary_large_image">'+GC)
    i=s.find('</head>')
    return s[:i]+tags+'\n'+s[i:]
# Poradca: po jednom otvoreni s #poradca si prehliadac zapamata rezim (localStorage); #klient ho vypne
ADVJS=("<script>try{var h=location.hash;if(h==='#poradca')localStorage.setItem('kk_poradca','1');"
 "else if(h==='#klient')localStorage.removeItem('kk_poradca');"
 "else if(!h&&localStorage.getItem('kk_poradca')==='1')history.replaceState(null,'',location.pathname+location.search+'#poradca')}catch(e){}"
 "addEventListener('hashchange',function(){if(/^#(poradca$|klient$|k-)/.test(location.hash))location.reload()})</script>")
# Odkaz pre klienta s menom pre kalkulacky bez vlastneho (plink.js). ls = kluc localStorage, ktory stranka cita pri starte.
PL={'hypoteka.html':{'own':1},'nehnutelnost-vs-etf.html':{'own':1},
 'dochodok.html':{},
 'splatky.html':{'ls':'kalk-splatky'},
 'nehnutelnost.html':{'ls':'vynos-v1'},
 'max-hypoteka.html':{'skip':'[aria-labelledby="h-hk"],[aria-labelledby="h-par"]'},
 'investicie.html':{'btn':['#profiles .pbtn','#amounts .chip']}}
def lsjs(key):
    return ("<script>try{var h=location.hash;if(h.indexOf('#k-')===0){var s=h.slice(3).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';"
     "var o=JSON.parse(decodeURIComponent(escape(atob(s))));if(o.ls)localStorage.setItem('"+key+"',o.ls)}}catch(e){}</script>")
def addadv(s,name):
    if name not in RES or 'kk_poradca' in s.split('</head>')[0]: return s
    i=s.find('<head>')+len('<head>')
    pre=ADVJS+(lsjs(PL[name]['ls']) if 'ls' in PL.get(name,{}) else '')
    s=s[:i]+'\n'+pre+s[i:]
    if name in PL and 'kk_bar' not in s:
        js=open(os.path.join(_D,'plink.js')).read().replace('(CFG)','('+_json.dumps(PL[name],ensure_ascii=False)+')')
        css=open(os.path.join(_D,'plink.css')).read()
        j=s.rfind('</body>');s=s[:j]+'<style>'+css+'</style><script>'+js+'</script>\n'+s[j:]
    return s
def wrap(s):
    i=s.index('</style>')+len('</style>')
    return HEAD+s[:i]+'\n</head>\n<body>\n'+s[i:]+'\n</body>\n</html>\n'
for a,b in M.items():
    open(os.path.join(OUT,b),'w').write(addadv(addhead(addpdf(addcta(addbar(addfoot(wrap(open(SRC+a).read())),b),b),b),b),b))
FULL={'Kalkulacka_investicna_mapa.html':'investicie.html','Kalkulacka_max_hypoteka.html':'max-hypoteka.html','Kalkulacka_vynos_nehnutelnosti.html':'nehnutelnost.html'}
# FULL = uz kompletne HTML dokumenty (stiahnute artifacty), kopiruju sa bez obalenia
for a,b in FULL.items():
    open(os.path.join(OUT,b),'w').write(addadv(addhead(addpdf(addcta(addbar(addfoot(open(SRC+a).read()),b),b),b),b),b))
open(os.path.join(OUT,'index.html'),'w').write(addhead(addfoot(wrap(open(os.path.join(os.path.dirname(__file__),'index_src.html')).read())),'index.html'))
# poradca.html = Ivorov rozcestnik (bez statistiky a bez odkazu z webu)
open(os.path.join(OUT,'poradca.html'),'w').write(addfoot(wrap(open(os.path.join(_D,'poradca_src.html')).read())))
print(sorted(os.listdir(OUT)))

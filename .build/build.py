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
 '<span><a href="./" style="color:inherit">Všetky kalkulačky</a></span>'
 '<span>Mobil: <a href="tel:+421908844237" style="color:inherit">+421 908 844 237</a></span>'
 '<span>Email: <a href="mailto:kundrikivor@ovbmail.eu" style="color:inherit">kundrikivor@ovbmail.eu</a></span>'
 '</div>'
 '<p style="margin:10px 0 0;font-size:13px;opacity:.75;max-width:70em">© 2026 Mgr. Ivor Kundrik. Všetky práva vyhradené. '
 'Kalkulačky vrátane textov, grafickej úpravy a výpočtových postupov sú autorským dielom chráneným zákonom č. 185/2015 Z. z. (Autorský zákon). '
 'Kopírovanie, úprava, šírenie alebo iné použitie bez predchádzajúceho písomného súhlasu autora je zakázané. '
 'Výpočty sú orientačné a nie sú ponukou ani investičným odporúčaním.</p>'
 '</footer>')
OLD_SIG='<span>Pripravil: <b>Mgr. Ivor Kundrik</b>, Financial Advisor</span>'
def addfoot(s):
    s=s.replace(OLD_SIG,'<span></span>')
    if 'Ivor Kundrik. Všetky práva vyhradené' in s: return s
    i=s.rfind('</body>')
    return s[:i]+FOOT+'\n'+s[i:]
NAV=('<nav style="max-width:1240px;margin:0 auto;padding:10px max(5vw,16px) 0;font-size:15px">'
 '<a href="./" style="display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:1px solid rgba(127,127,127,.35);border-radius:22px;color:inherit;text-decoration:none;font-weight:600">'
 '<span aria-hidden="true">←</span> Všetky kalkulačky</a></nav>'
 '<script>try{if(history.length<=1){var u=location.href;history.replaceState({kalkIdx:1},"",new URL("./",u).href);history.pushState(null,"",u)}addEventListener("popstate",function(e){if(e.state&&e.state.kalkIdx)location.replace(new URL("./",location.href).href)})}catch(e){}</script>')
def addnav(s):
    if 'Všetky kalkulačky</a></nav>' in s: return s
    i=s.find('<body');j=s.find('>',i)+1
    return s[:j]+NAV+s[j:]
def wrap(s):
    i=s.index('</style>')+len('</style>')
    return HEAD+s[:i]+'\n</head>\n<body>\n'+s[i:]+'\n</body>\n</html>\n'
for a,b in M.items():
    open(os.path.join(OUT,b),'w').write(addnav(addfoot(wrap(open(SRC+a).read()))))
FULL={'Kalkulacka_investicna_mapa.html':'investicie.html','Kalkulacka_max_hypoteka.html':'max-hypoteka.html','Kalkulacka_vynos_nehnutelnosti.html':'nehnutelnost.html'}
# FULL = uz kompletne HTML dokumenty (stiahnute artifacty), kopiruju sa bez obalenia
for a,b in FULL.items():
    open(os.path.join(OUT,b),'w').write(addnav(addfoot(open(SRC+a).read())))
open(os.path.join(OUT,'index.html'),'w').write(addfoot(wrap(open(os.path.join(os.path.dirname(__file__),'index_src.html')).read())))
print(sorted(os.listdir(OUT)))

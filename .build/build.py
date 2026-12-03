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
 'Výpočty sú orientačné a nie sú ponukou ani investičným odporúčaním.</p>'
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
def wrap(s):
    i=s.index('</style>')+len('</style>')
    return HEAD+s[:i]+'\n</head>\n<body>\n'+s[i:]+'\n</body>\n</html>\n'
for a,b in M.items():
    open(os.path.join(OUT,b),'w').write(addbar(addfoot(wrap(open(SRC+a).read())),b))
FULL={'Kalkulacka_investicna_mapa.html':'investicie.html','Kalkulacka_max_hypoteka.html':'max-hypoteka.html','Kalkulacka_vynos_nehnutelnosti.html':'nehnutelnost.html'}
# FULL = uz kompletne HTML dokumenty (stiahnute artifacty), kopiruju sa bez obalenia
for a,b in FULL.items():
    open(os.path.join(OUT,b),'w').write(addbar(addfoot(open(SRC+a).read()),b))
open(os.path.join(OUT,'index.html'),'w').write(addfoot(wrap(open(os.path.join(os.path.dirname(__file__),'index_src.html')).read())))
print(sorted(os.listdir(OUT)))

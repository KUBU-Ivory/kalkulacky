import os,sys
SRC='/mnt/project-files/kalkulacky/'
OUT=sys.argv[1]
os.makedirs(OUT,exist_ok=True)
M={'Kalkulacka_hypoteka_vs_rezerva.html':'hypoteka.html','Kalkulacka_splatok_uveru.html':'splatky.html','Kalkulacka_dochodok.html':'dochodok.html','Kalkulacka_nehnutelnost_vs_etf.html':'nehnutelnost-vs-etf.html'}
HEAD='<!doctype html>\n<html lang="sk">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n'
FOOT='<footer style="max-width:1240px;margin:0 auto;padding:8px max(5vw,16px) 32px;font-size:14px;opacity:.75">Pripravil: <b>Mgr. Ivor Kundrik</b>, Financial Advisor</footer>'
def addfoot(s):
    if 'Financial Advisor' in s: return s
    i=s.rfind('</body>')
    return s[:i]+FOOT+'\n'+s[i:]
def wrap(s):
    i=s.index('</style>')+len('</style>')
    return HEAD+s[:i]+'\n</head>\n<body>\n'+s[i:]+'\n</body>\n</html>\n'
for a,b in M.items():
    open(os.path.join(OUT,b),'w').write(addfoot(wrap(open(SRC+a).read())))
FULL={'Kalkulacka_investicna_mapa.html':'investicie.html','Kalkulacka_max_hypoteka.html':'max-hypoteka.html','Kalkulacka_vynos_nehnutelnosti.html':'nehnutelnost.html'}
# FULL = uz kompletne HTML dokumenty (stiahnute artifacty), kopiruju sa bez obalenia
for a,b in FULL.items():
    open(os.path.join(OUT,b),'w').write(addfoot(open(SRC+a).read()))
open(os.path.join(OUT,'index.html'),'w').write(wrap(open(os.path.join(os.path.dirname(__file__),'index_src.html')).read()))
print(sorted(os.listdir(OUT)))

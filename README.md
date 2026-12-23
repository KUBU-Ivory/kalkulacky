# Finančné kalkulačky

Statická stránka (GitHub Pages) s kalkulačkami Mgr. Ivora Kundrika:

- `index.html` – rozcestník
- `hypoteka.html` – Hypotéka splatená skôr (investovanie popri hypotéke)
- `splatky.html` – Splátky úveru
- `dochodok.html` – Dôchodok
- `max-hypoteka.html` – Maximálna hypotéka z príjmu
- `investicie.html` – Investičná mapa portfólií
- `nehnutelnost.html` – Výnosová kalkulačka nehnuteľnosti

Zdrojové verzie sú v projekte v `kalkulacky/`. `.build/build.py <výstup>` ich obalí do samostatných HTML stránok.

Každá kalkulačka má tlačidlo „Stiahnuť výsledok v PDF“ (`.build/pdf.js`, texty pre každú kalkulačku sú v objekte `P`). Knižnica jsPDF a písmo Inter (podmnožina so slovenskými znakmi) sú v `lib/` a načítajú sa až po kliknutí.

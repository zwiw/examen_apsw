## Eroarea 1

- Pași de reproducere și date folosite: deschid / și apăs „Ghid” în meniu.
- Rezultat observat: se deschide /ajutor, cu „Pagină inexistentă”.
- Rezultat așteptat: se deschide ghidul la /ghid.
- Fișier, componentă și cauză: src/App.jsx, App; linkul indica /ajutor, dar ruta este /ghid.
- Modificare efectuată: am schimbat to="/ajutor" în to="/ghid".
- Retestare și rezultat: „Ghid” afișează „Ghid de utilizare”.

## Eroarea 2

- Pași de reproducere și date folosite: scriu „permis”, aleg „Transport” și apăs „Resetează”.
- Rezultat observat: textul se șterge, dar categoria „Transport” rămâne selectată.
- Rezultat așteptat: căutare goală, „Toate categoriile” și 6 rezultate.
- Fișier, componentă și cauză: src/Catalog.jsx, Catalog; funcția reset nu reseta starea category.
- Modificare efectuată: am adăugat setCategory('') în reset.
- Retestare și rezultat: apar „Toate categoriile” și „Rezultate (6)”.

## Eroarea 3

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Servicii favorite
- Componente create sau modificate
- Unde se păstrează starea și cum se actualizează
- Teste efectuate și rezultate

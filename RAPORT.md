## Eroarea 1

- Pași de reproducere și date folosite: deschid `/` și apăs „Ghid” în meniu.
- Rezultat observat: se deschide `/ajutor`, cu mesajul „Pagină inexistentă”.
- Rezultat așteptat: se deschide ghidul la `/ghid`.
- Fișier, componentă și cauză: `src/App.jsx`, `App`; linkul indica `/ajutor`, dar ruta definită este `/ghid`.
- Modificare efectuată: am schimbat `to="/ajutor"` în `to="/ghid"`.
- Retestare și rezultat: „Ghid” deschide `/ghid` și afișează „Ghid de utilizare”.

## Eroarea 2

- Pași de reproducere și date folosite: scriu „permis”, aleg categoria „Transport” și apăs „Resetează”.
- Rezultat observat: textul se șterge, dar categoria „Transport” rămâne selectată.
- Rezultat așteptat: căutare goală, „Toate categoriile” și 6 rezultate.
- Fișier, componentă și cauză: `src/Catalog.jsx`, `Catalog`; funcția `reset` nu reseta starea `category`.
- Modificare efectuată: am adăugat `setCategory('')` în `reset`.
- Retestare și rezultat: apar „Toate categoriile” și „Rezultate (6)”.

## Eroarea 3

- Pași de reproducere și date folosite: deschid `/servicii/domiciliu` (taxa 0).
- Rezultat observat: în fișă apare „Nespecificată”, iar în catalog „Gratuit”.
- Rezultat așteptat: „Gratuit” în ambele locuri.
- Fișier, componentă și cauză: `src/Details.jsx`, `Details`; valoarea 0 era tratată ca falsă.
- Modificare efectuată: verific explicit `service.fee === 0`.
- Retestare și rezultat: apare „Gratuit”; la „permis” apare „180 lei”.

## Servicii favorite

- Componente create sau modificate: create `Favorites` și `FavoriteButton`; modificate `App` și `Catalog`. `ServiceCard` este reutilizată.
- Unde se păstrează starea și cum se actualizează: în `App`, cu `useState`. `toggleFavorite` adaugă sau elimină id-ul, iar `useEffect` salvează lista în `localStorage`. Datele ajung în pagini prin props.
- Teste efectuate și rezultate: am salvat două servicii (contor 2), am reîncărcat pagina (selecția s-a păstrat), am deschis detaliile și am golit lista (mesaj și link spre catalog).
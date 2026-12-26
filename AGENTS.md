# Cat Clinic: guida per chi lavora sul codice

Leggi prima `HANDOFF.md`. Le regole di gioco sono in `GAME_DESIGN.md`, i numeri in `ECONOMY.md`, le prove in `ECONOMY_REPORT.md`.

## Regole del progetto

- **Niente push, deploy o pubblicazioni senza autorizzazione esplicita.** GitHub Pages pubblica `main`: ogni push su `main` va online.
- Non aggiungere nulla che non sia stato chiesto. Un miglioramento si propone, e si costruisce dopo il sì.
- Niente backend, account, pubblicità, acquisti reali o sistemi commerciali.
- Non azzerare e non rendere illeggibili le partite esistenti.
- Non dichiarare validato un bilanciamento senza aver eseguito le simulazioni.
- I gatti camminano con le zampe. Scivolare o saltellare è già stato rifiutato.

## Com'è fatto

Tutto il gioco è in `index.html`: nessuna build, nessuna dipendenza. Una sola riga contiene l'audio in base64 (circa 1,3 MB). Per leggere il file: `cut -c1-1500 index.html > /tmp/s.html`.

| Parte | Dove |
|---|---|
| Numeri dell'economia | `CONFIG` e `catalog` |
| Regole pure, senza pagina | da `const CONFIG` a `// Persistence and validation` |
| Salvataggi | `migrate` e `validate`, chiave `catclinic.v1`, `schemaVersion` 4 |
| Disegni degli oggetti | `item`, `playProp`, `palettes` |
| Pannelli | funzioni `...View` e `act` |
| Debug | `debugTools` |

`tools/simulate.js` legge le regole da `index.html`, quindi le due intestazioni citate sopra devono restare al loro posto.

## Vincoli tecnici

- Il numero di un oggetto in `catalog` e quello di un gatto sono permanenti: i salvataggi li usano. I nuovi oggetti vanno in fondo.
- Il caso passa solo da `rand(s)`: lo stesso salvataggio dà sempre gli stessi risultati, anche dopo un aggiornamento della pagina.
- Gli arrivi usano due orologi salvati: `next` (cibo) e `wild` (spontanei). `keepCompany` garantisce i due gatti minimi.
- Se cambia la forma del salvataggio, aumenta `schemaVersion` e aggiungi un passaggio in `migrate`.

## Verifica

```
node tools/simulate.js 300 risultati.json              # tutto, circa 3 minuti
node tools/simulate.js 40 risultati.json "^regolare$"  # una prova rapida
```

Dopo una modifica alla pagina, controlla telefono verticale, telefono orizzontale e computer.

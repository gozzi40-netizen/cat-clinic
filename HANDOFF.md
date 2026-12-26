# Cat Clinic: passaggio di consegne

## Stato al 27 dicembre 2026

- **Online:** V4 con la correzione degli arrivi, su GitHub Pages da `main`, pubblicata con l'autorizzazione esplicita.
- Punti di ripristino in `main`: `376844f` (prima V4) e `6d30999` (ultima V3).

## Fatto

- V4: tempi di recupero, ricompense, tre tipi di crocchette, dieci livelli, 30 oggetti acquistabili, migrazione, Debug, simulatore.
- Arrivi: prima `spawn()` si fermava con le ciotole vuote, e `reconcile()` non chiamava più nessuno. Ora ci sono sempre due gatti, pazienti spontanei ogni 5-8 minuti e arrivi extra con il cibo.

## Provato

- 6.900 partite simulate: vedi `ECONOMY_REPORT.md`.
- Telefono verticale, telefono orizzontale e computer con Chromium: ciotole, acquisti, cura, dimissione, ampliamenti, negozio, Debug, esportazione e importazione, aggiornamento della pagina, partite V2, V3 e prima V4. Nessun errore JavaScript.

Non provato su Safari né su un telefono vero.

Arrivi, su tutti e tre i formati:

| Prova | Esito |
|---|---|
| Nuova partita senza cibo | 3 gatti visibili |
| Partita esistente senza cibo | 2 |
| Zero monete e zero crocchette | 2 |
| Giardino completamente vuoto | 2 appena si carica |
| Tutti i pazienti presi in carico | 2 ospiti sani |
| Ritorno dopo 30 minuti | 6, di cui 4 pazienti |
| Ritorno dopo 24 ore | 6, di cui 4 pazienti, nessun arretrato |
| Otto aggiornamenti e cambi di stanza | stessi gatti, posti, pose, orologi e monete |
| Giardino pieno | nessun arrivo e nessuna porzione persa in 10 ore |
| Clinica piena | gatti visibili, nessun ricovero oltre i letti |

## Da sapere

- Il gioco non ha un service worker e non ne ha mai avuto uno nella storia del progetto. L'unica cache è quella normale del browser e di GitHub Pages.

- Una partita aperta con questa versione non si può più leggere con la prima V4 o con la V3. Prima di tornare indietro, esporta un backup.
- I problemi economici ancora aperti sono in fondo a `ECONOMY_REPORT.md`.
- Il menu Debug è visibile a tutti (`DEBUG_ENABLED`).

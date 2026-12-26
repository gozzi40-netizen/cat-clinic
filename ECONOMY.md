# Cat Clinic V4: economia

I valori vivono in `CONFIG` e `catalog`, dentro `index.html`. Le prove sono in `ECONOMY_REPORT.md`.

## Ricoveri e ricompense

| Cure | Recupero | Monete base | Entro 24 ore |
|---|---|---|---|
| 1 | 5 min | 30 | 45 e 1 Cat Coin |
| 2 | 10 min | 45 | 60 e 1 Cat Coin |
| 3 | 15 min | 60 | 75 e 1 Cat Coin |
| 4 | 20 min | 75 | 90 e 1 Cat Coin |
| 5 | 25 min | 90 | 105 e 1 Cat Coin |
| 6 | 30 min | 105 | 120 e 1 Cat Coin |

Oltre le 24 ore dalla guarigione resta la ricompensa base. La finestra è `CONFIG.window`. Il primo ricovero, quello di prova, dura 30 secondi.

## Arrivi senza cibo

- Un paziente ogni 5-8 minuti (`CONFIG.wild`), anche a pagina chiusa, fino a 4 pazienti in giardino. Non consuma crocchette.
- Se in giardino ci sono meno di 2 gatti (`CONFIG.company`) arrivano ospiti sani. Non danno monete, Cat Coin o XP.

## Crocchette

Gli arrivi con il cibo si sommano a quelli spontanei. Metà sono pazienti.

| Tipo | Prezzo a porzione | Un arrivo ogni | Confezioni |
|---|---|---|---|
| Basic | gratis | 180-300 s | senza limiti |
| Premium | 5 | 60-120 s | 10 a 50, 50 a 250 |
| Deluxe | 15 | 60-120 s | 10 a 150, 50 a 750 |

Tre ciotole da 5 porzioni. La prima confezione da 10 Premium è gratis, come nella V3. Se nessun gatto può arrivare, la porzione non si consuma.

## Livelli

Partenza con 300 monete.

| Livello | Monete | Cat Coin | Letti |
|---|---|---|---|
| 1 | 0 | 0 | 4 |
| 2 | 300 | 5 | 5 |
| 3 | 700 | 12 | 6 |
| 4 | 1.200 | 25 | 7 |
| 5 | 2.000 | 45 | 8 |
| 6 | 3.000 | 90 | 9 |
| 7 | 4.500 | 165 | 10 |
| 8 | 6.500 | 270 | 11 |
| 9 | 9.500 | 400 | 12 |
| 10 | 14.000 | 600 | 12 |

I Cat Coin dei livelli 6-10 sono più alti della proposta iniziale (75, 110, 160, 230, 320): vedi il rapporto.

## Negozio

30 oggetti acquistabili, tre per livello, più Lettino e Palla iniziali. In totale 152.350 monete e 61 Cat Coin.

| N. | Oggetto | Tipo | Livello | Monete | Cat Coin | Vale come |
|---|---|---|---|---|---|---|
| 0 | Lettino | Letto | 1 | iniziale | - | - |
| 1 | Palla | Gioco | 1 | iniziale | - | - |
| 2 | Gomitolo | Gioco | 1 | 150 | - | - |
| 3 | Cuscino | Letto | 1 | 200 | - | - |
| 14 | Vaso fiorito | Decoro | 1 | 250 | - | - |
| 4 | Casetta | Letto | 2 | 350 | - | - |
| 15 | Palla a stelle | Gioco | 2 | 450 | - | Palla |
| 16 | Lampada calda | Strumento | 2 | 600 | - | - |
| 5 | Tiragraffi | Gioco | 3 | 700 | - | - |
| 17 | Cuscino menta | Letto | 3 | 850 | - | Cuscino |
| 18 | Gomitolo di seta | Gioco | 3 | 1.000 | - | Gomitolo |
| 6 | Tunnel | Gioco | 4 | 1.200 | - | - |
| 19 | Lanterne | Decoro | 4 | 1.400 | - | - |
| 20 | Tiragraffi fiorito | Gioco | 4 | 1.600 | - | Tiragraffi |
| 7 | Ruota | Gioco | 5 | 1.800 | - | - |
| 21 | Casetta nel bosco | Letto | 5 | 2.100 | - | Casetta |
| 22 | Tunnel di tela | Gioco | 5 | 2.400 | - | Tunnel |
| 8 | Fontanella | Decoro | 6 | 2.700 | - | - |
| 23 | Bilancia | Strumento | 6 | 3.100 | - | - |
| 24 | Ruota d’argento | Gioco | 6 | 3.500 | - | Ruota |
| 9 | Kit deluxe | Strumento | 7 | 4.000 | - | - |
| 25 | Acquario | Decoro | 7 | 4.500 | - | Fontanella |
| 26 | Letto di nuvola | Letto | 7 | 5.000 | - | Cuscino |
| 10 | Velluto | Letto | 8 | 6.000 | - | - |
| 27 | Microscopio | Strumento | 8 | 7.000 | - | Kit deluxe |
| 28 | Tiragraffi imperiale | Gioco | 8 | 8.000 | - | Tiragraffi |
| 11 | Giardino zen | Decoro | 9 | 9.500 | 3 | - |
| 29 | Velluto notte | Letto | 9 | 11.000 | 5 | Velluto |
| 30 | Planetario | Decoro | 9 | 13.000 | 8 | Giardino zen |
| 12 | Castello felino | Letto | 10 | 15.000 | 10 | Casetta |
| 31 | Ruota cosmica | Gioco | 10 | 20.000 | 15 | Ruota |
| 13 | Suite stellare | Letto | 10 | 25.000 | 20 | Velluto |

«Vale come» indica l'oggetto originale di cui condivide i gatti e i giochi.

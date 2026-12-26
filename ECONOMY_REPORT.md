# Cat Clinic V4: rapporto economico

Simulazioni eseguite il 27 dicembre 2026 con `node tools/simulate.js 300`, dopo la correzione degli arrivi: 300 partite per ognuna delle 23 combinazioni, 180 giorni ciascuna, 6.900 partite in tutto. Il simulatore esegue le regole vere lette da `index.html`. I semi sono fissi (`20261226 + k × 7919`), quindi i risultati si possono ripetere.

I giocatori simulati seguono abitudini scelte da noi, non dati di persone reali.

## Risultato

| Obiettivo | Esito |
|---|---|
| Sempre almeno due gatti in giardino | Raggiunto: minimo osservato 2 in ogni partita |
| Progredire senza comprare crocchette | Raggiunto: il regolare arriva al livello 10 in 94 giorni senza cibo e in 74 con le Basic |
| Vantaggio concreto del cibo | Raggiunto: con le Premium il regolare arriva in 54 giorni |
| Livello 2 in fretta | Entro il primo giorno per regolare e assiduo, al secondo accesso per l'occasionale |
| Livello 10 regolare in 45-75 giorni | Raggiunto: 54 giorni |
| Livello 10 assiduo in 25-45 giorni | Raggiunto, vicino al minimo: 27 giorni |
| L'occasionale può progredire | Raggiunto: livello 10 al giorno 147 |
| Nessun blocco irreversibile | Nessuna partita bloccata su 6.900, saldo mai negativo |
| Ricoveri fino a 30 minuti | Massimo osservato: 30 minuti |

## Quanto vale il cibo (giocatore regolare)

| Cibo | Livello 10 | Curati in 180 giorni | Monete guadagnate | Spesa cibo |
|---|---|---|---|---|
| Nessuno | giorno 94 | 3.115 | 256.530 | 0 |
| Basic | giorno 74 | 3.976 | 327.675 | 0 |
| Premium | giorno 54 | 5.579 | 459.885 | 36.300 |
| Deluxe | giorno 55 | 5.458 | 449.655 | 103.950 |

Deluxe non dà più monete di Premium: serve a trovare i gatti rari e il trentesimo gatto.

## Profili

- **Occasionale:** un accesso al giorno di 20 minuti.
- **Regolare:** tre accessi di 10-20 minuti.
- **Assiduo:** cinque accessi di 20 minuti.
- **Irregolare:** fino a quattro accessi di 3-20 minuti, metà saltati a caso.
- **Assenze:** come il regolare, con assenze di 24, 48 e 72 ore.

Gli altri scenari cambiano una scelta alla volta.

## Giorno in cui si raggiunge ogni livello (mediana)

| Profilo | L2 | L3 | L4 | L5 | L6 | L7 | L8 | L9 | L10 | L10 p10 / p50 / p90 |
|---|---|---|---|---|---|---|---|---|---|---|
| occasionale | 1,9 | 3,9 | 6,9 | 12 | 21 | 36 | 59 | 94 | 147 | 142 / 147 / 151 |
| irregolare | 0,9 | 2,4 | 3,9 | 7,5 | 13 | 23 | 40 | 64 | 101 | 94 / 101 / 111 |
| assenze | 0,6 | 1,3 | 2,4 | 4,3 | 7,3 | 14 | 25 | 42 | 67 | 66 / 67 / 68 |
| regolare | 0,6 | 1,3 | 2,4 | 4,3 | 7,3 | 13 | 21 | 35 | 54 | 53 / 54 / 55 |
| assiduo | 0,5 | 0,8 | 1,5 | 2,5 | 3,9 | 6,6 | 11 | 17 | 27 | 26 / 27 / 27 |

## Tutti gli scenari a 180 giorni

Mediane, tranne dove sono indicati p10 / p50 / p90. «Spontanei» sono i pazienti arrivati senza cibo.

| Scenario | L2 | L5 | L10 p10 / p50 / p90 | Livello finale | Curati spontanei | Curati con il cibo | Monete da spontanei | Monete dal cibo | Spesa cibo | In ritardo | Oggetti | Gatti | Negozio completo | Saldo monete | Saldo Cat Coin | Bloccate |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| occasionale | 1,9 | 12 | 142 / 147 / 151 | 10 | 674 | 1.558 | 54.495 | 125.880 | 20.050 | 196 | 28 | 30 | mai | 15.175 | 389 | 0 |
| regolare | 0,6 | 4,3 | 53 / 54 / 55 | 10 | 1.656 | 3.928 | 136.350 | 323.340 | 40.750 | 0 | 30 | 30 | 84 | 234.065 | 3.902 | 0 |
| assiduo | 0,5 | 2,5 | 26 / 27 / 27 | 10 | 3.460 | 8.012 | 285.450 | 660.255 | 79.800 | 0 | 30 | 30 | 42 | 690.620 | 9.791 | 0 |
| irregolare | 0,9 | 7,5 | 94 / 101 / 111 | 10 | 914 | 2.208 | 74.400 | 179.805 | 24.800 | 183 | 30 | 30 | 151 | 40.510 | 1.259 | 0 |
| assenze | 0,6 | 4,3 | 66 / 67 / 68 | 10 | 1.349 | 3.197 | 110.595 | 261.420 | 34.200 | 135 | 30 | 30 | 104 | 151.320 | 2.729 | 0 |
| occasionale · finestra 12 h | 1,9 | 27 | mai / mai / mai | 8 | 639 | 1.490 | 45.765 | 107.475 | 15.450 | 1.428 | 24 | 29 | mai | 64.630 | 82 | 0 |
| regolare · finestra 12 h | 0,6 | 4,3 | 53 / 54 / 55 | 10 | 1.656 | 3.928 | 136.350 | 323.340 | 40.750 | 0 | 30 | 30 | 84 | 234.065 | 3.902 | 0 |
| assiduo · finestra 12 h | 0,5 | 2,5 | 26 / 27 / 27 | 10 | 3.460 | 8.012 | 285.450 | 660.255 | 79.800 | 0 | 30 | 30 | 42 | 690.620 | 9.791 | 0 |
| irregolare · finestra 12 h | 0,9 | 9,4 | 124 / 135 / 149 | 10 | 909 | 2.195 | 70.650 | 170.805 | 26.500 | 911 | 30 | 30 | 160 | 25.955 | 517 | 0 |
| assenze · finestra 12 h | 0,6 | 4,3 | 66 / 67 / 68 | 10 | 1.349 | 3.197 | 110.595 | 261.420 | 34.200 | 135 | 30 | 30 | 104 | 151.320 | 2.729 | 0 |
| regolare · solo basic | 0,6 | 4,6 | 73 / 74 / 75 | 10 | 2.184 | 1.792 | 179.850 | 147.825 | 0 | 0 | 30 | 29 | 105 | 139.805 | 2.299 | 0 |
| regolare · solo premium | 0,6 | 4,3 | 53 / 54 / 55 | 10 | 1.653 | 3.926 | 136.305 | 323.580 | 36.300 | 0 | 30 | 29 | 82 | 238.775 | 3.898 | 0 |
| regolare · solo deluxe | 0,6 | 4,6 | 54 / 55 / 57 | 10 | 1.687 | 3.771 | 138.915 | 310.740 | 103.950 | 0 | 30 | 30 | 100 | 160.260 | 3.778 | 0 |
| occasionale · senza cibo | 1,9 | 17 | mai / mai / mai | 9 | 1.184 | 3 | 95.865 | 255 | 0 | 101 | 24 | 29 | mai | 11.035 | 70 | 0 |
| regolare · senza cibo | 0,6 | 5,6 | 94 / 94 / 95 | 10 | 3.112 | 3 | 256.245 | 285 | 0 | 0 | 30 | 29 | 135 | 65.880 | 1.438 | 0 |
| assiduo · senza cibo | 0,5 | 2,9 | 49 / 50 / 50 | 10 | 5.937 | 3 | 489.525 | 270 | 0 | 0 | 30 | 29 | 71 | 301.950 | 4.264 | 0 |
| occasionale · solo basic | 1,9 | 14 | mai / mai / mai | 9 | 866 | 715 | 69.945 | 57.855 | 0 | 136 | 27 | 29 | mai | 10.475 | 411 | 0 |
| occasionale · solo deluxe | 1,9 | 13 | 149 / 153 / 156 | 10 | 687 | 1.425 | 55.470 | 115.140 | 39.900 | 182 | 27 | 30 | mai | 4.245 | 298 | 0 |
| regolare · spende tutto | mai | mai | mai / mai / mai | 1 | 937 | 2.138 | 77.355 | 176.085 | 259.850 | 0 | 1 | 14 | mai | 30 | 3.071 | 0 |
| regolare · negozio | 0,9 | 7,3 | 60 / 61 / 63 | 10 | 1.652 | 3.898 | 136.140 | 321.060 | 43.750 | 0 | 30 | 30 | 86 | 228.530 | 3.869 | 0 |
| regolare · ampliamenti | 0,6 | 3,9 | 58 / 59 / 60 | 10 | 1.630 | 3.796 | 134.205 | 312.105 | 36.100 | 0 | 30 | 30 | 88 | 225.275 | 3.745 | 0 |
| regolare · collezione | 0,6 | 7,3 | 60 / 61 / 62 | 10 | 1.651 | 3.906 | 136.005 | 321.585 | 43.900 | 0 | 30 | 30 | 86 | 228.835 | 3.876 | 0 |
| occasionale · spende tutto | mai | mai | mai / mai / mai | 1 | 507 | 629 | 41.100 | 50.790 | 94.050 | 100 | 1 | 14 | mai | 20 | 1.033 | 0 |

## Proiezioni a 7, 15, 30, 60, 90 e 180 giorni

Livello e saldo monete: p10 / p50 / p90. Il resto è la mediana.

#### Occasionale

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | di cui spontanei | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 3 / 4 / 4 | 4.305 | 4.200 | 75 / 350 / 1.065 | 49 | 42 | 13 | 60 | 19 | 49 | 5 | 450 | 6 | 18 |
| 15 | 5 / 5 / 5 | 11.175 | 9.950 | 200 / 625 / 1.160 | 127 | 87 | 40 | 146 | 46 | 127 | 11 | 1.100 | 10 | 22 |
| 30 | 6 / 6 / 6 | 25.515 | 22.250 | 805 / 1.585 / 2.400 | 287 | 177 | 110 | 324 | 99 | 287 | 27 | 2.500 | 15 | 24 |
| 60 | 7 / 8 / 8 | 55.650 | 51.050 | 580 / 1.720 / 6.475 | 625 | 612 | 26 | 697 | 211 | 625 | 60 | 5.100 | 20 | 28 |
| 90 | 8 / 8 / 8 | 86.610 | 69.050 | 3.455 / 11.350 / 13.245 | 977 | 612 | 361 | 1.077 | 325 | 977 | 93 | 7.650 | 23 | 29 |
| 180 | 10 / 10 / 10 | 180.375 | 149.050 | 12.425 / 15.175 / 17.375 | 2.027 | 1.638 | 389 | 2.232 | 674 | 2.027 | 196 | 20.050 | 28 | 30 |

#### Irregolare

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | di cui spontanei | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 4 / 4 / 5 | 7.545 | 5.750 | 120 / 625 / 1.450 | 89 | 42 | 29 | 98 | 31 | 89 | 5 | 800 | 8 | 20 |
| 15 | 5 / 6 / 6 | 18.270 | 15.950 | 200 / 1.080 / 2.075 | 213 | 177 | 52 | 231 | 69 | 213 | 12 | 1.700 | 12 | 22 |
| 30 | 7 / 7 / 7 | 39.750 | 36.050 | 630 / 1.885 / 3.515 | 456 | 342 | 118 | 494 | 145 | 456 | 28 | 3.550 | 18 | 26 |
| 60 | 8 / 8 / 9 | 82.260 | 69.050 | 2.125 / 6.005 / 10.720 | 951 | 612 | 285 | 1.016 | 299 | 951 | 58 | 7.000 | 23 | 29 |
| 90 | 9 / 9 / 9 | 125.580 | 107.050 | 3.860 / 9.725 / 16.065 | 1.451 | 1.020 | 423 | 1.545 | 454 | 1.451 | 90 | 12.350 | 26 | 29 |
| 180 | 10 / 10 / 10 | 254.205 | 194.050 | 27.040 / 40.510 / 50.980 | 2.932 | 1.673 | 1.259 | 3.122 | 914 | 2.932 | 183 | 24.800 | 30 | 30 |

#### Assenze

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | di cui spontanei | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 5 / 5 / 6 | 14.460 | 11.350 | 360 / 2.070 / 2.770 | 177 | 87 | 87 | 184 | 56 | 177 | 0 | 1.400 | 11 | 22 |
| 15 | 7 / 7 / 7 | 31.665 | 29.450 | 290 / 1.220 / 2.490 | 379 | 342 | 37 | 395 | 119 | 379 | 8 | 2.900 | 16 | 24 |
| 30 | 8 / 8 / 8 | 64.695 | 56.050 | 1.005 / 4.060 / 5.600 | 774 | 612 | 162 | 798 | 238 | 774 | 16 | 5.700 | 21 | 28 |
| 60 | 9 / 9 / 9 | 126.210 | 107.050 | 6.320 / 8.785 / 11.285 | 1.500 | 1.020 | 480 | 1.547 | 460 | 1.500 | 39 | 13.100 | 26 | 29 |
| 90 | 10 / 10 / 10 | 187.680 | 169.050 | 1.215 / 4.160 / 18.905 | 2.226 | 1.653 | 573 | 2.297 | 683 | 2.226 | 63 | 19.700 | 29 | 30 |
| 180 | 10 / 10 / 10 | 372.015 | 194.050 | 146.640 / 151.320 / 156.565 | 4.402 | 1.673 | 2.729 | 4.546 | 1.349 | 4.402 | 135 | 34.200 | 30 | 30 |

#### Regolare

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | di cui spontanei | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 5 / 5 / 6 | 14.460 | 11.350 | 360 / 2.070 / 2.770 | 177 | 87 | 87 | 184 | 56 | 177 | 0 | 1.400 | 11 | 22 |
| 15 | 7 / 7 / 7 | 34.245 | 29.450 | 405 / 1.705 / 2.790 | 417 | 342 | 75 | 425 | 128 | 417 | 0 | 3.150 | 16 | 26 |
| 30 | 8 / 8 / 8 | 72.645 | 62.050 | 565 / 5.010 / 6.665 | 883 | 612 | 271 | 891 | 266 | 883 | 0 | 6.350 | 22 | 29 |
| 60 | 10 / 10 / 10 | 150.225 | 134.050 | 1.045 / 3.415 / 10.875 | 1.824 | 1.628 | 196 | 1.831 | 543 | 1.824 | 0 | 16.550 | 27 | 30 |
| 90 | 10 / 10 / 10 | 227.655 | 194.050 | 11.580 / 15.700 / 19.010 | 2.765 | 1.673 | 1.092 | 2.773 | 821 | 2.765 | 0 | 22.600 | 30 | 30 |
| 180 | 10 / 10 / 10 | 459.690 | 194.050 | 228.075 / 234.065 / 239.360 | 5.575 | 1.673 | 3.902 | 5.584 | 1.656 | 5.575 | 0 | 40.750 | 30 | 30 |

#### Assiduo

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | di cui spontanei | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 7 / 7 / 7 | 31.110 | 26.750 | 290 / 1.630 / 2.475 | 378 | 342 | 36 | 386 | 118 | 378 | 0 | 2.950 | 15 | 24 |
| 15 | 8 / 8 / 8 | 72.540 | 62.050 | 780 / 5.235 / 6.650 | 882 | 612 | 270 | 890 | 270 | 882 | 0 | 6.450 | 22 | 29 |
| 30 | 10 / 10 / 10 | 152.115 | 134.050 | 1.755 / 4.640 / 7.155 | 1.845 | 1.628 | 217 | 1.853 | 560 | 1.845 | 0 | 16.900 | 27 | 30 |
| 60 | 10 / 10 / 10 | 310.575 | 194.050 | 89.790 / 93.520 / 96.940 | 3.769 | 1.673 | 2.096 | 3.777 | 1.140 | 3.769 | 0 | 29.500 | 30 | 30 |
| 90 | 10 / 10 / 10 | 469.110 | 194.050 | 238.550 / 242.510 / 247.550 | 5.691 | 1.673 | 4.018 | 5.701 | 1.720 | 5.691 | 0 | 42.050 | 30 | 30 |
| 180 | 10 / 10 / 10 | 945.705 | 194.050 | 685.095 / 690.620 / 697.190 | 11.464 | 1.673 | 9.791 | 11.472 | 3.460 | 11.464 | 0 | 79.800 | 30 | 30 |

## Finestra di 12 o 24 ore

Resta di 24 ore perché è la scelta meno punitiva. Con 12 ore l'occasionale perde circa due bonus su tre e in 180 giorni si ferma al livello 8.

## Correzioni fatte durante le prove

- Con gli arrivi spontanei e le Premium più rapide arrivano più pazienti. Con i Cat Coin precedenti (75, 120, 180, 260, 370) il regolare arrivava al livello 10 in 38 giorni e l'assiduo in 18, sotto gli obiettivi (prova da 12 partite). I livelli 6-10 ora chiedono 90, 165, 270, 400 e 600 Cat Coin. I tempi tornano quasi uguali a prima.
- Monete degli ampliamenti, prezzi degli oggetti e ricompense non sono cambiati.

## Farming

- Gli ospiti non danno monete, Cat Coin o XP. In 200 ore simulate di sole carezze a quasi 4.000 ospiti: 0 monete.
- I due orologi degli arrivi sono salvati. Otto aggiornamenti della pagina e cambi di stanza non spostano gatti, orologi o monete.
- Una carezza può dare monete una sola volta per visita, e solo da pazienti e gatti attirati dal cibo.

## Problemi che restano

1. **Le monete si accumulano dopo gli acquisti, più di prima.** Al giorno 180 il regolare ha circa 234.000 monete e l'assiduo circa 691.000, senza altro da comprare. Lo stesso vale per i Cat Coin.
2. **Chi spende tutto in Deluxe a ogni visita resta al livello 1.** Può comunque curare e smettere quando vuole.
3. **Senza Deluxe si arriva a 29 gatti.** Il trentesimo richiede una ciotola Deluxe.
4. **L'occasionale senza cibo o con sole Basic arriva al livello 9 in 180 giorni.** Continua a progredire, ma lentamente.
5. **L'occasionale perde circa il 9% dei bonus,** perché a volte supera le 24 ore.
6. **L'assiduo è vicino al limite basso** dei 25 giorni.

## Che cosa c'era prima: audit della V3

| Nella V3 | Nella V4 |
|---|---|
| Ricoveri da 4 o 8 ore | 5-30 minuti secondo le cure |
| 100 monete fisse, più 25 e 1 Cat Coin | 30-105 monete secondo le cure, più 15 e 1 Cat Coin |
| La stessa cura poteva ripetersi nel ricovero | Cure tutte diverse |
| Livelli con XP obbligatori | Solo monete e Cat Coin |
| 14 oggetti | 32, di cui 30 acquistabili |
| Un solo limite di 6 gatti per sani e malati | 4 pazienti e 2 visitatori, almeno 2 gatti sempre presenti |
| Un tipo di crocchette, 5 porzioni in regalo a chi non aveva monete | Tre tipi, Basic sempre gratis |
| Ultimo gatto dopo 13.500 XP o 60 giorni | Livello 10, Giardino zen e Deluxe |

I file AGENTS, GAME_DESIGN, ECONOMY e HANDOFF citati nella richiesta non esistevano nel progetto: li ho creati.

## Partite esistenti

Livello, monete, Cat Coin, XP, oggetti, gatti, album, ricordini, statistiche e audio restano. Le crocchette della V3 diventano Premium. Un ricovero in corso conserva la percentuale già fatta e ricalcola il resto. Un gatto già guarito resta guarito, ma alla dimissione vale la nuova ricompensa.

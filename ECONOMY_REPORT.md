# Cat Clinic V4: rapporto economico

Simulazioni eseguite il 26 dicembre 2026 con `node tools/simulate.js 300`: 300 partite per ognuna delle 20 combinazioni, 180 giorni ciascuna, 6.000 partite in tutto. Il simulatore esegue le regole vere lette da `index.html`, non una copia. I semi sono fissi (`20261226 + k × 7919`), quindi i risultati si possono ripetere.

I giocatori simulati seguono abitudini scelte da me, non dati di persone reali.

## Risultato

| Obiettivo | Esito |
|---|---|
| Livello 2 in fretta | Raggiunto: entro il primo giorno per regolare e assiduo, al secondo accesso per l'occasionale |
| Livello 10 regolare in 45-75 giorni | Raggiunto: 52 giorni. Chi compra prima gli oggetti arriva a 86 |
| Livello 10 assiduo in 25-45 giorni | Raggiunto, vicino al minimo: 27 giorni |
| Negozio e collezione dopo il livello 10 | Raggiunto: regolare 116 e 67 giorni, assiduo 60 e 35 |
| L'occasionale può progredire | Raggiunto: livello 10 al giorno 146 |
| Nessun blocco irreversibile | Nessuna partita bloccata su 6.000, saldo mai negativo |
| Ricoveri fino a 30 minuti | Massimo osservato: 30 minuti |

## Profili

- **Occasionale:** un accesso al giorno di 20 minuti.
- **Regolare:** tre accessi di 10-20 minuti.
- **Assiduo:** cinque accessi di 20 minuti.
- **Irregolare:** fino a quattro accessi di 3-20 minuti, metà saltati a caso.
- **Assenze:** come il regolare, con assenze di 24, 48 e 72 ore.

Gli altri scenari cambiano una scelta alla volta: un solo tipo di crocchette, priorità a negozio, ampliamenti o collezione, spesa di tutte le monete, finestra di 12 ore.

## Giorno in cui si raggiunge ogni livello (mediana)

| Profilo | L2 | L3 | L4 | L5 | L6 | L7 | L8 | L9 | L10 | L10 p10 / p50 / p90 |
|---|---|---|---|---|---|---|---|---|---|---|
| occasionale | 1,9 | 3,9 | 7,8 | 14 | 24 | 40 | 63 | 97 | 146 | 141 / 146 / 150 |
| irregolare | 0,9 | 2,4 | 4,5 | 8,7 | 15 | 25 | 40 | 62 | 93 | 84 / 93 / 102 |
| assenze | 0,6 | 1,4 | 2,6 | 5,3 | 8,6 | 15 | 25 | 42 | 64 | 59 / 64 / 65 |
| regolare | 0,6 | 1,4 | 2,6 | 5,3 | 8,6 | 14 | 22 | 34 | 52 | 50 / 52 / 53 |
| assiduo | 0,5 | 0,8 | 1,5 | 2,8 | 4,5 | 7,5 | 12 | 18 | 27 | 26 / 27 / 27 |

## Tutti gli scenari a 180 giorni

Mediane, tranne dove sono indicati p10 / p50 / p90.

| Scenario | L2 | L5 | L10 p10 / p50 / p90 | Livello finale | Curati | In ritardo | Spesa cibo | Oggetti | Gatti | Negozio completo | Saldo monete p10 / p50 / p90 | Saldo Cat Coin | Partite bloccate |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| occasionale | 1,9 | 14 | 141 / 146 / 150 | 10 | 1.557 | 133 | 14.250 | 25 | 30 | mai | 1.970 / 4.570 / 7.310 | 323 | 0 |
| regolare | 0,6 | 5,3 | 50 / 52 / 53 | 10 | 4.029 | 0 | 34.850 | 30 | 30 | 116 | 106.020 / 110.240 / 114.175 | 2.871 | 0 |
| assiduo | 0,5 | 2,8 | 26 / 27 / 27 | 10 | 7.845 | 0 | 68.750 | 30 | 30 | 60 | 391.840 / 397.595 / 404.485 | 6.687 | 0 |
| irregolare | 0,9 | 8,7 | 84 / 93 / 102 | 10 | 2.376 | 136 | 20.300 | 29 | 30 | mai | 2.220 / 10.775 / 19.090 | 1.104 | 0 |
| assenze | 0,6 | 5,3 | 59 / 64 / 65 | 10 | 3.290 | 91 | 28.550 | 30 | 30 | 143 | 48.785 / 52.795 / 56.745 | 2.040 | 0 |
| occasionale · finestra 12 h | 1,9 | 30 | mai / mai / mai | 8 | 1.548 | 984 | 14.700 | 24 | 29 | mai | 21.500 / 23.585 / 25.840 | 96 | 0 |
| regolare · finestra 12 h | 0,6 | 5,3 | 50 / 52 / 53 | 10 | 4.029 | 0 | 34.850 | 30 | 30 | 116 | 106.020 / 110.240 / 114.175 | 2.871 | 0 |
| assiduo · finestra 12 h | 0,5 | 2,8 | 26 / 27 / 27 | 10 | 7.845 | 0 | 68.750 | 30 | 30 | 60 | 391.840 / 397.595 / 404.485 | 6.687 | 0 |
| irregolare · finestra 12 h | 0,9 | 11 | 111 / 122 / 131 | 10 | 2.378 | 676 | 24.200 | 28 | 30 | mai | 1.905 / 11.610 / 17.930 | 571 | 0 |
| assenze · finestra 12 h | 0,6 | 5,3 | 59 / 64 / 65 | 10 | 3.290 | 91 | 28.550 | 30 | 30 | 143 | 48.785 / 52.795 / 56.745 | 2.040 | 0 |
| regolare · solo basic | 0,6 | 5,9 | 64 / 66 / 67 | 10 | 3.028 | 0 | 0 | 30 | 29 | 138 | 57.645 / 60.650 / 63.800 | 1.871 | 0 |
| regolare · solo premium | 0,6 | 4,9 | 50 / 51 / 52 | 10 | 4.039 | 0 | 34.150 | 30 | 29 | 115 | 107.625 / 111.570 / 115.440 | 2.880 | 0 |
| regolare · solo deluxe | 0,6 | 5,6 | 53 / 54 / 56 | 10 | 4.015 | 0 | 100.950 | 30 | 30 | 148 | 38.935 / 42.825 / 46.835 | 2.857 | 0 |
| occasionale · solo basic | 1,9 | 17 | mai / mai / mai | 9 | 1.121 | 95 | 0 | 24 | 29 | mai | 4.515 / 6.265 / 8.305 | 300 | 0 |
| occasionale · solo deluxe | 1,9 | 16 | 151 / 156 / 161 | 10 | 1.507 | 127 | 38.550 | 22 | 29 | mai | 535 / 2.815 / 5.510 | 281 | 0 |
| regolare · spende tutto | mai | mai | mai / mai / mai | 1 | 2.993 | 0 | 252.500 | 1 | 14 | mai | 5 / 25 / 45 | 2.989 | 0 |
| regolare · negozio | 0,9 | 8,6 | 84 / 86 / 88 | 10 | 4.024 | 0 | 45.000 | 30 | 30 | 122 | 94.605 / 99.390 / 103.535 | 2.867 | 0 |
| regolare · ampliamenti | 0,6 | 4,6 | 50 / 51 / 52 | 10 | 4.006 | 0 | 34.950 | 30 | 30 | 117 | 104.050 / 108.060 / 111.915 | 2.849 | 0 |
| regolare · collezione | 0,6 | 8,6 | 84 / 86 / 88 | 10 | 4.027 | 0 | 45.100 | 30 | 30 | 122 | 95.390 / 99.620 / 104.040 | 2.868 | 0 |
| occasionale · spende tutto | mai | mai | mai / mai / mai | 1 | 1.047 | 92 | 86.600 | 1 | 14 | mai | 5 / 25 / 45 | 953 | 0 |

## Proiezioni a 7, 15, 30, 60, 90 e 180 giorni

Livello e saldo monete: p10 / p50 / p90. Il resto è la mediana.

#### Occasionale

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 3 / 3 / 4 | 3.720 | 3.000 | 110 / 565 / 1.005 | 42 | 17 | 22 | 52 | 42 | 4 | 450 | 6 | 18 |
| 15 | 4 / 5 / 5 | 9.135 | 7.750 | 135 / 540 / 1.105 | 104 | 87 | 19 | 119 | 104 | 9 | 1.100 | 8 | 20 |
| 30 | 6 / 6 / 6 | 19.560 | 17.750 | 245 / 910 / 1.590 | 221 | 162 | 59 | 248 | 221 | 20 | 2.400 | 13 | 22 |
| 60 | 7 / 7 / 8 | 40.815 | 32.550 | 1.735 / 4.470 / 5.840 | 460 | 282 | 175 | 510 | 460 | 44 | 4.850 | 17 | 26 |
| 90 | 8 / 8 / 8 | 61.890 | 51.050 | 3.685 / 5.335 / 7.405 | 701 | 462 | 238 | 771 | 701 | 66 | 7.250 | 20 | 28 |
| 180 | 10 / 10 / 10 | 125.820 | 110.050 | 1.970 / 4.570 / 7.310 | 1.418 | 1.095 | 323 | 1.557 | 1.418 | 133 | 14.250 | 25 | 30 |

#### Irregolare

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 4 / 4 / 5 | 6.615 | 5.750 | 135 / 630 / 1.425 | 77 | 42 | 28 | 86 | 77 | 4 | 750 | 8 | 20 |
| 15 | 5 / 5 / 6 | 14.895 | 11.350 | 220 / 1.110 / 2.485 | 173 | 87 | 51 | 189 | 173 | 10 | 1.750 | 11 | 22 |
| 30 | 7 / 7 / 7 | 31.275 | 26.750 | 375 / 1.560 / 2.785 | 360 | 282 | 84 | 388 | 360 | 22 | 3.600 | 15 | 24 |
| 60 | 8 / 8 / 9 | 63.765 | 51.050 | 940 / 3.620 / 8.040 | 740 | 462 | 198 | 786 | 740 | 44 | 7.050 | 20 | 28 |
| 90 | 9 / 9 / 10 | 96.465 | 78.550 | 1.335 / 5.700 / 12.375 | 1.114 | 722 | 304 | 1.191 | 1.114 | 68 | 10.400 | 23 | 29 |
| 180 | 10 / 10 / 10 | 193.515 | 169.050 | 2.220 / 10.775 / 19.090 | 2.237 | 1.133 | 1.104 | 2.376 | 2.237 | 136 | 20.300 | 29 | 30 |

#### Assenze

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 5 / 5 / 5 | 11.685 | 9.950 | 290 / 895 / 1.410 | 142 | 87 | 55 | 147 | 142 | 0 | 1.400 | 10 | 22 |
| 15 | 6 / 7 / 7 | 24.540 | 22.250 | 230 / 1.480 / 4.105 | 293 | 282 | 29 | 304 | 293 | 5 | 2.900 | 13 | 24 |
| 30 | 8 / 8 / 8 | 48.465 | 42.550 | 485 / 1.875 / 3.270 | 579 | 462 | 117 | 595 | 579 | 11 | 5.500 | 18 | 26 |
| 60 | 9 / 9 / 10 | 92.475 | 71.550 | 930 / 11.540 / 13.465 | 1.102 | 722 | 366 | 1.133 | 1.102 | 26 | 10.200 | 22 | 29 |
| 90 | 10 / 10 / 10 | 136.770 | 121.050 | 1.470 / 4.200 / 7.525 | 1.624 | 1.100 | 524 | 1.673 | 1.624 | 43 | 14.900 | 26 | 30 |
| 180 | 10 / 10 / 10 | 269.520 | 194.050 | 48.785 / 52.795 / 56.745 | 3.193 | 1.153 | 2.040 | 3.290 | 3.193 | 91 | 28.550 | 30 | 30 |

#### Regolare

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 5 / 5 / 5 | 11.685 | 9.950 | 290 / 895 / 1.410 | 142 | 87 | 55 | 147 | 142 | 0 | 1.400 | 10 | 22 |
| 15 | 7 / 7 / 7 | 26.475 | 22.250 | 270 / 1.160 / 2.020 | 321 | 282 | 40 | 327 | 321 | 0 | 3.100 | 13 | 24 |
| 30 | 8 / 8 / 8 | 54.090 | 46.550 | 1.205 / 2.800 / 4.545 | 657 | 462 | 195 | 662 | 657 | 0 | 6.200 | 19 | 28 |
| 60 | 10 / 10 / 10 | 109.635 | 92.550 | 655 / 5.150 / 7.595 | 1.330 | 1.092 | 238 | 1.335 | 1.330 | 0 | 11.900 | 23 | 29 |
| 90 | 10 / 10 / 10 | 165.210 | 149.050 | 855 / 3.440 / 14.035 | 2.004 | 1.118 | 887 | 2.009 | 2.004 | 0 | 17.750 | 28 | 30 |
| 180 | 10 / 10 / 10 | 331.980 | 194.050 | 106.020 / 110.240 / 114.175 | 4.024 | 1.153 | 2.871 | 4.029 | 4.024 | 0 | 34.850 | 30 | 30 |

#### Assiduo

| Giorno | Livello | Monete guadagnate | Monete spese | Saldo monete | Cat Coin presi | Cat Coin spesi | Saldo Cat Coin | Curati | Puntuali | In ritardo | Spesa cibo | Oggetti | Gatti |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 7 | 6 / 6 / 7 | 23.565 | 17.750 | 290 / 3.200 / 4.190 | 287 | 162 | 119 | 292 | 287 | 0 | 2.850 | 13 | 24 |
| 15 | 8 / 8 / 8 | 52.290 | 46.550 | 450 / 1.585 / 3.680 | 634 | 462 | 172 | 640 | 634 | 0 | 6.100 | 19 | 27 |
| 30 | 10 / 10 / 10 | 106.050 | 92.550 | 1.810 / 4.145 / 6.535 | 1.287 | 1.092 | 195 | 1.293 | 1.287 | 0 | 11.850 | 23 | 29 |
| 60 | 10 / 10 / 10 | 214.065 | 194.050 | 845 / 3.530 / 24.350 | 2.599 | 1.153 | 1.449 | 2.605 | 2.599 | 0 | 23.350 | 30 | 30 |
| 90 | 10 / 10 / 10 | 322.500 | 194.050 | 96.815 / 100.770 / 104.935 | 3.910 | 1.153 | 2.757 | 3.916 | 3.910 | 0 | 34.750 | 30 | 30 |
| 180 | 10 / 10 / 10 | 646.440 | 194.050 | 391.840 / 397.595 / 404.485 | 7.840 | 1.153 | 6.687 | 7.845 | 7.840 | 0 | 68.750 | 30 | 30 |

## Finestra di 12 o 24 ore

Ho tenuto 24 ore perché è la scelta meno punitiva. Con 12 ore l'occasionale perde circa due bonus su tre e in 180 giorni si ferma al livello 8. L'irregolare passa da 93 a 122 giorni. Regolare, assiduo e assenze non cambiano.

## Correzioni fatte durante le prove

- Con i Cat Coin proposti per i livelli 7-10 (110, 160, 230, 320) l'assiduo arrivava al livello 10 in 24-26 giorni, a cavallo dell'obiettivo (prova preliminare da 8 partite). Li ho portati a 120, 180, 260, 370. Il regolare è passato da circa 49 a 52 giorni.
- I prezzi degli oggetti e gli altri livelli sono quelli proposti.

## Problemi che restano

1. **Le monete si accumulano dopo gli acquisti.** Al giorno 180 il regolare ha circa 110.000 monete e l'assiduo circa 398.000, senza altro da comprare. Lo stesso vale per i Cat Coin.
2. **Chi spende tutto in Deluxe a ogni visita resta al livello 1.** Non è bloccato: continua a curare e può smettere quando vuole, perché Basic è gratis. Il gioco però non lo avvisa.
3. **Con sole Basic, o sole Premium, si arriva a 29 gatti.** Il trentesimo richiede una ciotola Deluxe.
4. **L'occasionale perde circa il 9% dei bonus.** Entra una volta al giorno a orari un po' diversi, quindi a volte supera le 24 ore.
5. **L'occasionale non finisce il negozio in 180 giorni:** ne ha comprati 25 su 30. All'irregolare ne manca uno.
6. **L'assiduo è vicino al limite basso** dei 25 giorni. Chi gioca più di cinque volte al giorno può andare più veloce.

## Che cosa c'era prima: audit della V3

| Nella V3 | Nella V4 |
|---|---|
| Ricoveri da 4 o 8 ore | 5-30 minuti secondo le cure |
| 100 monete fisse, più 25 e 1 Cat Coin | 30-105 monete secondo le cure, più 15 e 1 Cat Coin |
| La stessa cura poteva ripetersi nel ricovero | Cure tutte diverse |
| Livelli con XP obbligatori | Solo monete e Cat Coin |
| 14 oggetti | 32, di cui 30 acquistabili |
| Un solo limite di 6 gatti per sani e malati | 4 pazienti e 2 visitatori |
| Un tipo di crocchette, 5 porzioni in regalo a chi non aveva monete | Tre tipi, Basic sempre gratis |
| Ultimo gatto dopo 13.500 XP o 60 giorni | Livello 10, Giardino zen e Deluxe |

I file AGENTS, GAME_DESIGN, ECONOMY e HANDOFF citati nella richiesta non esistevano nel progetto: li ho creati.

## Partite esistenti

Livello, monete, Cat Coin, XP, oggetti, gatti, album, ricordini, statistiche e audio restano. Le crocchette della V3 diventano Premium. Un ricovero in corso conserva la percentuale già fatta e ricalcola il resto. Un gatto già guarito resta guarito, ma alla dimissione vale la nuova ricompensa.

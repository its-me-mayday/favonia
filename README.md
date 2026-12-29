# Favonia

Gioco d'azione a fumetti per browser PC, ambientato in Capitanata e sul Gargano.

Cristalda ripara barche a Vieste. Quando qualcuno ruba il vento diventa **Favonia**, dal nome del vento caldo di Foggia, e vola con ali di tela e legno costruite sul trabucco del nonno.

**Gioca:** https://its-me-mayday.github.io/favonia/

## Albi

Si giocano in ordine, uno dopo l'altro. I progressi si salvano nel browser a ogni tappa.

1. **Vento contrario**: Tavoliere, saline, Vieste, grotte marine
2. **La foresta senza fiato**: Foresta Umbra
3. **La notte delle fiammelle**: Foggia, ipogei, Lucera
4. **Il respiro di Diomede**: isole Tremiti

## Comandi

| Tasto | Azione |
| --- | --- |
| WASD o frecce | Volo |
| Clic sinistro | Lancia la rete verso il mouse |
| J | Lancia la rete con mira automatica |
| Spazio (tieni e rilascia) | Favugnata |
| Shift | Scatto |
| P o Esc | Pausa |
| M | Audio |

Contro i boss: rete sulle tre ruote rosse, poi tre Favugnate.

## Sviluppo

HTML, CSS e JavaScript senza dipendenze né build. Grafica in Canvas 2D e audio con Web Audio, tutto generato dal codice.

```sh
python3 -m http.server 8000
```

Poi apri http://localhost:8000.

| File | Contenuto |
| --- | --- |
| `js/base.js` | Canvas, costanti, utilità |
| `js/art.js` | Tratto, retini, lettering, personaggi |
| `js/data.js` | Dati dell'albo 1, officina, audio, stato |
| `js/land.js` | Capitanata |
| `js/scene.js` | Sfondi, rendering, interfaccia |
| `js/panels.js` | Tavole a fumetti |
| `js/levels.js` | Albi 2, 3 e 4 |
| `js/spirits.js` | Spiriti del folklore locale |
| `js/play.js` | Comandi e logica di gioco |
| `js/main.js` | Avvio e menu |

## Font

Luckiest Guy, Knewave e Grandstander, inclusi in `fonts.css`. Le licenze sono in `licenses/`.

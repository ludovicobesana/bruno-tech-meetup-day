# Tech Meetup Day – Bruno Demo

Questa repository accompagna il talk "Bruno per test API versionati e CI-ready" presentato al **Tech Meetup Day @ SmartCityLab Milano** (19 dicembre 2025). L'obiettivo è mostrare, con un esempio pratico, come strutturare collezioni Bruno leggere, versionabili e pronte per la CLI.

Slide Deck: [Click here](https://www.slideshare.net/slideshow/testing-api-open-source-con-bruno-techdaymeetup-2025-1c65/284722357)

## Contesto evento
- **Quando:** venerdì 19 dicembre 2025 · 08:30 → 19:00
- **Dove:** SmartCityLab Milano, Via Giuseppe Ripamonti 88
- **Organizzazione:** Arkemis · NoCode Community – Italy
- **Focus:** talk, workshop, networking, podcast live e momenti community

## Cosa trovi in questa repo
- **Bruno collection di esempio** (`integration/`) per interrogare l'API pubblica `https://jsonplaceholder.typicode.com/users`.
- **Script e test** che mostrano come usare variabili, pre-request hook e asserzioni in Bru Lang.
- **Workflow CLI** per eseguire i test senza interfaccia grafica, ideale per CI/CD o demo live.

## Struttura
- `integration/bruno.json` · manifest della collection
- `integration/collection.bru` · metadati della raccolta
- `integration/requests/users/*.bru` · richieste e test sugli endpoint `/users`
- `integration/environments/local.json` · variabili da usare con `bru run --env-file`
- `integration/README.md` · comandi rapidi per la Bruno CLI
- `.github/copilot-instructions.md` · linee guida per automatizzare la manutenzione dei test

## Primi passi
1. Installare la CLI Bruno (richiede Node.js):
	```bash
	npm install -g @usebruno/cli
	```
2. Eseguire la collection dal folder `integration/`:
	```bash
	cd integration
	bru run requests/users --env-file environments/local.json -r
	```
3. Aprire la collection nell'app Bruno per esplorare richieste, script e test.

## CI/CD di esempio
- Il workflow GitHub Actions `Bruno Tests` installa la CLI e lancia i run tramite `bru run requests/users --config bruno.json --env local -r`.
- Viene eseguito su push e pull request verso `main`, così da evidenziare regressioni sulle API demo.
- Puoi adattarlo puntando alla tua collection o aggiungendo step per esportare i report (`--output`).

---

© 2025 [Ludovico Besana](https://www.ludovicobesana.com/). Tutti i diritti riservati.


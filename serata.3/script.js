// =========================================================================
// 1. CENTRO DI CONTROLLO UNICO (MODIFICA QUI TESTI, LINK, SQUADRE E TEMPI)
// =========================================================================
const GAME_CONFIG = {
  branding: {
    gameTitle: "ERM, ACTUALLY!",
    preRevealLabel: "IL GIOCO",
    logoImageUrl: "https://forre01.github.io/Erm-Actually-/media/Icona.png"
  },
  buzzer: {
    qrImageUrl: "https://forre01.github.io/Erm-Actually-/media/qrcodebuzzer.png",
    joinUrl: "",
    caption: "Scannerizzami e facciamo una prova"
  },
  audio: {
    musicRoundSrc: "https://forre01.github.io/Erm-Actually-/serata.3/categorie.mp3",
    introSrc: "https://forre01.github.io/Erm-Actually-/media/presentazione.mp3",
    gameLoopSrc: "https://forre01.github.io/Erm-Actually-/media/Musicadelgioco.mp3",
    finaleLoopSrc: "https://forre01.github.io/Erm-Actually-/media/Gambling.mp3",
    levelMusicByCategory: {
      giochi: "https://forre01.github.io/Erm-Actually-/serata.3/giochi-di-carte.mp3",
      music: "https://forre01.github.io/Erm-Actually-/serata.3/white-girl-music.mp3",
      cucine: "https://forre01.github.io/Erm-Actually-/serata.3/cucine-dal-mondo.mp3",
      mare: "https://forre01.github.io/Erm-Actually-/serata.3/in-fondo-al-mar.mp3",
      film: "https://forre01.github.io/Erm-Actually-/serata.3/film-romantici.mp3",
      gambling: "https://forre01.github.io/Erm-Actually-/serata.3/gambling.mp3"
    },
    levelMusicById: {}
  },
  credits: {
    formatText: "Da un'idea di La Sedia a 2 Gambe",
    notaryKicker: "CON LA PARTECIPAZIONE STRAORDINARIA DI:",
    notaryName: "MARTINA COME NOTAIA",
    hostPrefix: "Presentato dal vostro",
    hostSuffix: "Forre di quartiere.",
    hostFriendlyWord: "benevolo",
    hostEvilWord: "malevolo"
  },
  teams: {
    yellow: { label: "Squadra Gialla", defaultLabel: "Squadra Gialla" },
    green:  { label: "Squadra Verde",  defaultLabel: "Squadra Verde" },
    blue:   { label: "Squadra Blu",    defaultLabel: "Squadra Blu" },
    pink:   { label: "Squadra Rosa",   defaultLabel: "Squadra Rosa" }
  },
  timelineSec: {
    totalDuration: 40,
    formatBanner: 2.5,
    hostFriendly: 11.0,
    heroAndTitle: 22.0,
    evilSwitchAndTitle: 23.0,
    fadeOutDuration: 3.0
  }
};

const musicCategories = [
  { id: 1, song: "Yu-Gi-Oh!", category: "GIOCHI DI CARTE E DA TAVOLO" },
  { id: 2, song: "WHITE GIRL WASTED", category: "WHITE GIRL MUSIC" },
  { id: 3, song: "Love Grows (Where My Rosemary Goes)", category: "CUCINE DAL MONDO" },
  { id: 4, song: "Fritto misto", category: "IN FONDO AL MAR" },
  { id: 5, song: "When You Say Nothing At All", category: "FILM ROMANTICI" },
  { id: 6, song: "Whatever It Takes", category: "GAMBLING" }
];

const RULES_ITEMS = [
  "Ci sono <strong>6 categorie</strong> divise in caselle da <strong>200, 300, 400 e 500 punti</strong>. Pi\u00f9 alto \u00e8 il valore, pi\u00f9 gli errori sono difficili da scovare.",
  "Si sceglie una casella e il presentatore legge una descrizione apparentemente corretta, in cui si nascondono <strong>esattamente 3 errori</strong>.",
  "Potete prenotarvi in qualsiasi momento, anche mentre il presentatore sta ancora leggendo, ma \u00e8 <strong>vietato prenotarsi prima che la parola o la frase sbagliata sia stata pronunciata a voce alta</strong>.",
  "Ogni risposta deve iniziare con <strong>\u201cErm, Actually...\u201d</strong>: se ve ne dimenticate, la risposta \u00e8 nulla. Poi potete indicare l\u2019errore e correggerlo, oppure limitarvi a indicarlo.",
  "<strong>Errore trovato e corretto bene:</strong> + valore della casella. <strong>Errore sbagliato o correzione sbagliata:</strong> \u2212 valore della casella.",
  "<strong>Se vi limitate a indicare l\u2019errore:</strong> guadagnate i punti normalmente, ma un altro giocatore pu\u00f2 provare a dare la correzione prima della rivelazione degli errori: se la sua correzione \u00e8 giusta, i punti passano a lui e voi non guadagnate nulla; se \u00e8 sbagliata, voi tenete i punti e lui li perde dal suo montepunti.",
  "<strong>Se la vostra correzione \u00e8 sbagliata:</strong> perdete i punti e un altro giocatore pu\u00f2 provare a correggere, con le stesse regole."
];

const EXAMPLE_CONFIG = {
  title: "La Divina Commedia",
  players: ["Paola", "Gianfranco", "Sid"],
  baseText:
    "La Divina Commedia \u00e8 il capolavoro della letteratura italiana. All'inizio dell'opera, il protagonista Dante si perde all'interno di una selva oscura e viene salvato dal fantasma del poeta {{ERR1}}, che si offre di fargli da guida. I due poeti iniziano cos\u00ec il loro lungo viaggio scendendo nei gironi dell'Inferno, dove incontrano l'iconico traghettatore di anime Caronte, descritto come un vecchio con la barba bianca e {{ERR2}}, che trasporta i peccatori a bordo della sua {{ERR3}}.",
  finalBannerText:
    "ERM, ACTUALLY! DA ADESSO GLI ERRORI SI VEDRANNO SOLO ALLA FINE DELL'AFFERMAZIONE E QUANDO NESSUNO AVR\u00c0 ALTRO DA CORREGGERE",
  steps: [
    {
      label: "Passo 0 \u00b7 Testo iniziale",
      note: "Il presentatore legge la descrizione con i 3 errori nascosti. Premi 'Passo successivo' per avanzare di un passaggio alla volta.",
      scores: { Paola: 0, Gianfranco: 0, Sid: 0 },
      slots: {
        ERR1: { text: "Giacomo Leopardi", state: "hidden" },
        ERR2: { text: "gli occhi circondati da fiamme di fuoco", state: "hidden" },
        ERR3: { text: "bicicletta da corsa", state: "hidden" }
      }
    },
    {
      label: "Passo 1A \u00b7 Paola indica l'errore 1",
      note: "Paola: \u201cErm, actually... Non \u00e8 Giacomo Leopardi.\u201d (Indica solo l'errore senza ancora darne la correzione).",
      scores: { Paola: 0, Gianfranco: 0, Sid: 0 },
      slots: {
        ERR1: { text: "Giacomo Leopardi", state: "wrong" },
        ERR2: { text: "gli occhi circondati da fiamme di fuoco", state: "hidden" },
        ERR3: { text: "bicicletta da corsa", state: "hidden" }
      }
    },
    {
      label: "Passo 1B \u00b7 Gianfranco corregge in Virgilio (+100)",
      note: "Gianfranco: \u201cErm, actually... Non \u00e8 Giacomo Leopardi, ma Virgilio.\u201d -> Gianfranco +100.",
      scores: { Paola: 0, Gianfranco: 100, Sid: 0 },
      slots: {
        ERR1: { text: "Virgilio", state: "fixed" },
        ERR2: { text: "gli occhi circondati da fiamme di fuoco", state: "hidden" },
        ERR3: { text: "bicicletta da corsa", state: "hidden" }
      }
    },
    {
      label: "Passo 2A \u00b7 Paola indica 'fiamme' e Sid prova 'laser'",
      note: "Paola indica \u201cocchi circondati da fiamme\u201d; Sid prova \u201cErm, actually... Non sono circondati da fiamme ma sono circondati da laser\u201d.",
      scores: { Paola: 0, Gianfranco: 100, Sid: 0 },
      slots: {
        ERR1: { text: "Virgilio", state: "fixed" },
        ERR2: { text: "gli occhi circondati da laser", state: "wrong" },
        ERR3: { text: "bicicletta da corsa", state: "hidden" }
      }
    },
    {
      label: "Passo 2B \u00b7 Rivelazione 'ruote di fuoco' (scambio punti)",
      note: "Il presentatore rivela \u201cruote di fuoco\u201d: Paola ottiene +100, Sid perde -100 per la correzione sbagliata, Gianfranco resta a 100.",
      scores: { Paola: 100, Gianfranco: 100, Sid: -100 },
      slots: {
        ERR1: { text: "Virgilio", state: "fixed" },
        ERR2: { text: "gli occhi circondati da ruote di fuoco", state: "fixed" },
        ERR3: { text: "bicicletta da corsa", state: "hidden" }
      }
    },
    {
      label: "Passo 3A \u00b7 Sid prova 'monopattino' (-100 / totale -200)",
      note: "Sid: \u201cErm, actually... Non su una bicicletta ma su un monopattino.\u201d -> Correzione sbagliata: Sid -100 (totale -200).",
      scores: { Paola: 100, Gianfranco: 100, Sid: -200 },
      slots: {
        ERR1: { text: "Virgilio", state: "fixed" },
        ERR2: { text: "gli occhi circondati da ruote di fuoco", state: "fixed" },
        ERR3: { text: "monopattino", state: "wrong" }
      }
    },
    {
      label: "Passo 3B \u00b7 Correzione finale in 'barca'",
      note: "Caronte trasporta i peccatori a bordo della sua barca.",
      scores: { Paola: 100, Gianfranco: 100, Sid: -200 },
      slots: {
        ERR1: { text: "Virgilio", state: "fixed" },
        ERR2: { text: "gli occhi circondati da ruote di fuoco", state: "fixed" },
        ERR3: { text: "barca", state: "fixed" }
      },
      showFinalBanner: true
    }
  ]
};

const BOARD_CATEGORIES = [
  {
    id: "giochi",
    label: "GIOCHI DI CARTE E DA TAVOLO",
    levels: {
      200: {
        title: "GIOCHI DI CARTE E DA TAVOLO - 200 PUNTI - Il Monopoly",
        prompt:
          "Il Monopoly \u00e8 uno dei giochi da tavolo pi\u00f9 famosi al mondo: i giocatori muovono la propria pedina sul tabellone lanciando tre dadi e cercano di comprare strade, stazioni e societ\u00e0, per poi far pagare l'affitto agli avversari. Ogni giocatore parte con la stessa somma di denaro e una pedina diversa, come il cilindro, la scarpa o il cane. Chi finisce sulle caselle Fortuna e Sfortuna pesca una carta, chi arriva sulla casella 'Vai in prigione' \u00e8 costretto a saltare dei turni, e passando dal 'Via' si riscuote una somma di denaro. Il gioco fu venduto dalla Parker Brothers negli anni Trenta e divent\u00f2 un successo mondiale durante la Grande Depressione. Le prime versioni, per\u00f2, si chiamavano The Landlord's Game e furono ideate dall'americana Lizzie Magie, che voleva criticare il comunismo e i monopoli.",
        correction:
          "Il Monopoly \u00e8 uno dei giochi da tavolo pi\u00f9 famosi al mondo: i giocatori muovono la propria pedina sul tabellone lanciando <span class='ex-tag-wrong'>tre dadi</span> e cercano di comprare strade, stazioni e societ\u00e0, per poi far pagare l'affitto agli avversari. Ogni giocatore parte con la stessa somma di denaro e una pedina diversa, come il cilindro, la scarpa o il cane. Chi finisce sulle caselle <span class='ex-tag-wrong'>Fortuna e Sfortuna</span> pesca una carta, chi arriva sulla casella 'Vai in prigione' \u00e8 costretto a saltare dei turni, e passando dal 'Via' si riscuote una somma di denaro. Il gioco fu venduto dalla Parker Brothers negli anni Trenta e divent\u00f2 un successo mondiale durante la Grande Depressione. Le prime versioni, per\u00f2, si chiamavano The Landlord's Game e furono ideate dall'americana Lizzie Magie, che voleva criticare <span class='ex-tag-wrong'>il comunismo</span> e i monopoli."
      },
      300: {
        title: "GIOCHI DI CARTE E DA TAVOLO - 300 PUNTI - Gli scacchi",
        prompt:
          "Gli scacchi sono uno dei giochi pi\u00f9 antichi e strategici del mondo. Le origini risalgono al chaturanga, un gioco nato in Cina e poi diffuso in Persia e in Europa. Ogni giocatore comanda sedici pezzi: un re, una regina, due torri, due alfieri, due cavalli e otto pedoni. Il cavallo \u00e8 l'unico pezzo che pu\u00f2 saltare sopra gli altri pezzi, con il suo caratteristico movimento a L, mentre l'alfiere si muove in diagonale e la torre in orizzontale e in verticale. Se un pedone raggiunge l'ultima fila dell'avversario pu\u00f2 essere promosso: di solito diventa un re, il pezzo pi\u00f9 potente. Lo scopo \u00e8 dare scacco matto al re avversario, cio\u00e8 attaccarlo in modo che non possa pi\u00f9 difendersi. Tra le mosse speciali c'\u00e8 l'arrocco, che coinvolge il re e la regina.",
        correction:
          "Gli scacchi sono uno dei giochi pi\u00f9 antichi e strategici del mondo. Le origini risalgono al chaturanga, un gioco nato in <span class='ex-tag-wrong'>Cina</span> e poi diffuso in Persia e in Europa. Ogni giocatore comanda sedici pezzi: un re, una regina, due torri, due alfieri, due cavalli e otto pedoni. Il cavallo \u00e8 l'unico pezzo che pu\u00f2 saltare sopra gli altri pezzi, con il suo caratteristico movimento a L, mentre l'alfiere si muove in diagonale e la torre in orizzontale e in verticale. Se un pedone raggiunge l'ultima fila dell'avversario pu\u00f2 essere promosso: di solito diventa <span class='ex-tag-wrong'>un re</span>, il pezzo pi\u00f9 potente. Lo scopo \u00e8 dare scacco matto al re avversario, cio\u00e8 attaccarlo in modo che non possa pi\u00f9 difendersi. Tra le mosse speciali c'\u00e8 l'arrocco, che coinvolge il re e la <span class='ex-tag-wrong'>regina</span>."
      },
      400: {
        title: "GIOCHI DI CARTE E DA TAVOLO - 400 PUNTI - Il Cluedo",
        prompt:
          "Cluedo \u00e8 un gioco da tavolo in cui bisogna scoprire chi ha commesso un omicidio, con quale arma e in quale luogo. Il nome nasce dall'unione di 'clue', che significa indizio, e della parola latina 'ludo', cio\u00e8 'io mangio'. Ambientato in una villa inglese con nove stanze, il gioco fu inventato dall'inglese Anthony Pratt durante la seconda guerra mondiale. Ogni giocatore interpreta uno dei sospettati e si sposta di stanza in stanza facendo ipotesi, e per vincere bisogna scoprire l'assassino, l'arma e il giorno del delitto. Ogni volta che qualcuno avanza un'ipotesi, gli altri giocatori che hanno una delle carte indicate devono mostrarla in segreto, e cos\u00ec si restringe il campo dei sospettati. Tra le armi ci sono il candeliere, il pugnale, il tubo di piombo, la rivoltella, la corda e la chiave inglese. La soluzione del mistero \u00e8 nascosta all'inizio della partita in una cassaforte al centro del tabellone.",
        correction:
          "Cluedo \u00e8 un gioco da tavolo in cui bisogna scoprire chi ha commesso un omicidio, con quale arma e in quale luogo. Il nome nasce dall'unione di 'clue', che significa indizio, e della parola latina 'ludo', cio\u00e8 '<span class='ex-tag-wrong'>io mangio</span>'. Ambientato in una villa inglese con nove stanze, il gioco fu inventato dall'inglese Anthony Pratt durante la seconda guerra mondiale. Ogni giocatore interpreta uno dei sospettati e si sposta di stanza in stanza facendo ipotesi, e per vincere bisogna scoprire l'assassino, l'arma e <span class='ex-tag-wrong'>il giorno</span> del delitto. Ogni volta che qualcuno avanza un'ipotesi, gli altri giocatori che hanno una delle carte indicate devono mostrarla in segreto, e cos\u00ec si restringe il campo dei sospettati. Tra le armi ci sono il candeliere, il pugnale, il tubo di piombo, la rivoltella, la corda e la chiave inglese. La soluzione del mistero \u00e8 nascosta all'inizio della partita in una <span class='ex-tag-wrong'>cassaforte</span> al centro del tabellone."
      },
      500: {
        title: "GIOCHI DI CARTE E DA TAVOLO - 500 PUNTI - Il poker (Texas Hold'em)",
        prompt:
          "Il poker \u00e8 uno dei giochi di carte pi\u00f9 famosi al mondo e la variante pi\u00f9 diffusa \u00e8 il Texas Hold'em, che secondo la tradizione ha origine nella cittadina di Robstown, nel Nevada. Ogni giocatore riceve due carte coperte, e sul tavolo vengono scoperte progressivamente cinque carte comuni: prima tre insieme, chiamate flop, poi una quarta, il turn, e infine l'ultima, il river. A ogni fase i giocatori possono passare, vedere la puntata, rilanciare o abbandonare la mano. Prima che le carte vengano distribuite, due giocatori versano le puntate obbligatorie, chiamate small blind e dealer. Dopo ogni mano il piatto va al vincitore, e la partita continua finch\u00e9 un solo giocatore non possiede tutte le fiche. Vince chi ha la combinazione migliore: la scala reale \u00e8 la pi\u00f9 forte, seguita dal poker, cio\u00e8 quattro carte uguali. Un'altra regola da ricordare \u00e8 che il colore batte il full, mentre la scala batte il tris. Chi convince gli avversari di avere una mano pi\u00f9 forte di quella che ha davvero sta facendo un bluff, mentre chi punta tutte le sue fiche dice di andare 'all-in'.",
        correction:
          "Il poker \u00e8 uno dei giochi di carte pi\u00f9 famosi al mondo e la variante pi\u00f9 diffusa \u00e8 il Texas Hold'em, che secondo la tradizione ha origine nella cittadina di Robstown, nel <span class='ex-tag-wrong'>Nevada</span>. Ogni giocatore riceve due carte coperte, e sul tavolo vengono scoperte progressivamente cinque carte comuni: prima tre insieme, chiamate flop, poi una quarta, il turn, e infine l'ultima, il river. A ogni fase i giocatori possono passare, vedere la puntata, rilanciare o abbandonare la mano. Prima che le carte vengano distribuite, due giocatori versano le puntate obbligatorie, chiamate small blind e <span class='ex-tag-wrong'>dealer</span>. Dopo ogni mano il piatto va al vincitore, e la partita continua finch\u00e9 un solo giocatore non possiede tutte le fiche. Vince chi ha la combinazione migliore: la scala reale \u00e8 la pi\u00f9 forte, seguita dal poker, cio\u00e8 quattro carte uguali. Un'altra regola da ricordare \u00e8 che <span class='ex-tag-wrong'>il colore batte il full</span>, mentre la scala batte il tris. Chi convince gli avversari di avere una mano pi\u00f9 forte di quella che ha davvero sta facendo un bluff, mentre chi punta tutte le sue fiche dice di andare 'all-in'."
      }
    }
  },
  {
    id: "music",
    label: "WHITE GIRL MUSIC",
    levels: {
      200: {
        title: "WHITE GIRL MUSIC - 200 PUNTI - Katy Perry",
        prompt:
          "Katy Perry, il cui vero nome \u00e8 Katheryn Hudson, \u00e8 una delle pi\u00f9 grandi popstar degli anni 2010. Prima del successo ha iniziato la carriera cantando musica country, con il nome di Katy Hudson, ma la vera svolta \u00e8 arrivata con I Kissed a Girl nel 2008. Il suo secondo album, Teenage Dream, \u00e8 celebre perch\u00e9 da esso sono stati estratti ben cinque singoli arrivati al primo posto della classifica americana, come California Gurls, realizzato insieme al rapper Pitbull. Durante lo spettacolo dell'intervallo del Super Bowl del 2015, Katy \u00e8 entrata in scena in sella a un enorme leone meccanico dorato. Tra i suoi altri grandi successi ci sono Firework, un inno all'autostima, e Roar, che insieme a Dark Horse fa parte dell'album Witness.",
        correction:
          "Katy Perry, il cui vero nome \u00e8 Katheryn Hudson, \u00e8 una delle pi\u00f9 grandi popstar degli anni 2010. Prima del successo ha iniziato la carriera cantando musica <span class='ex-tag-wrong'>country</span>, con il nome di Katy Hudson, ma la vera svolta \u00e8 arrivata con I Kissed a Girl nel 2008. Il suo secondo album, Teenage Dream, \u00e8 celebre perch\u00e9 da esso sono stati estratti ben cinque singoli arrivati al primo posto della classifica americana, come California Gurls, realizzato insieme al rapper <span class='ex-tag-wrong'>Pitbull</span>. Durante lo spettacolo dell'intervallo del Super Bowl del 2015, Katy \u00e8 entrata in scena in sella a un enorme leone meccanico dorato. Tra i suoi altri grandi successi ci sono Firework, un inno all'autostima, e Roar, che insieme a Dark Horse fa parte dell'album <span class='ex-tag-wrong'>Witness</span>."
      },
      300: {
        title: "WHITE GIRL MUSIC - 300 PUNTI - Rihanna",
        prompt:
          "Rihanna, il cui nome completo \u00e8 Robyn Rihanna Fenty, \u00e8 nata a Saint Michael, nell'isola di Giamaica, e ha iniziato la carriera giovanissima dopo essere stata scoperta dal produttore Evan Rogers. Il primo grande successo \u00e8 stato Pon de Replay, nel 2005, mentre nel 2007 \u00e8 esplosa con Umbrella, cantata in collaborazione con Eminem. Tra gli altri successi ci sono Diamonds, We Found Love insieme a Calvin Harris e Work in collaborazione con Drake. Oltre alla musica, ha fondato nel 2017 Fenty Beauty, un marchio di cosmetici diventato famoso per la grande variet\u00e0 di tonalit\u00e0 di rossetto pensate per tutte le carnagioni, e Savage X Fenty, una linea di intimo. Nel 2023 si \u00e8 esibita all'intervallo del Super Bowl rivelando di essere incinta del suo secondo figlio.",
        correction:
          "Rihanna, il cui nome completo \u00e8 Robyn Rihanna Fenty, \u00e8 nata a Saint Michael, nell'isola di <span class='ex-tag-wrong'>Giamaica</span>, e ha iniziato la carriera giovanissima dopo essere stata scoperta dal produttore Evan Rogers. Il primo grande successo \u00e8 stato Pon de Replay, nel 2005, mentre nel 2007 \u00e8 esplosa con Umbrella, cantata in collaborazione con <span class='ex-tag-wrong'>Eminem</span>. Tra gli altri successi ci sono Diamonds, We Found Love insieme a Calvin Harris e Work in collaborazione con Drake. Oltre alla musica, ha fondato nel 2017 Fenty Beauty, un marchio di cosmetici diventato famoso per la grande variet\u00e0 di tonalit\u00e0 di <span class='ex-tag-wrong'>rossetto</span> pensate per tutte le carnagioni, e Savage X Fenty, una linea di intimo. Nel 2023 si \u00e8 esibita all'intervallo del Super Bowl rivelando di essere incinta del suo secondo figlio."
      },
      400: {
        title: "WHITE GIRL MUSIC - 400 PUNTI - Beyonc\u00e9",
        prompt:
          "Beyonc\u00e9 Giselle Knowles \u00e8 nata a Houston, in Texas, e ha cominciato la carriera con le Destiny's Child, un trio composto da lei, Kelly Rowland e Ashanti. Il primo album da solista, Dangerously in Love, contiene Crazy in Love, realizzata con Jay-Z, che sarebbe poi diventato suo marito. Per il disco I Am... Sasha Fierce ha dato vita a un alter ego sul palco, chiamato appunto Sasha Fierce. Il singolo pi\u00f9 celebre dell'album \u00e8 Single Ladies, il cui video \u00e8 stato girato in colori sgargianti con due ballerine e una coreografia diventata virale. I fan di Beyonc\u00e9 si chiamano Beyhive, che significa 'alveare'. Nel 2016 ha pubblicato Lemonade, un album visivo uscito in esclusiva su Spotify e sul canale televisivo HBO, e nel 2018 il suo concerto al festival Coachella \u00e8 stato ribattezzato 'Beychella'.",
        correction:
          "Beyonc\u00e9 Giselle Knowles \u00e8 nata a Houston, in Texas, e ha cominciato la carriera con le Destiny's Child, un trio composto da lei, Kelly Rowland e <span class='ex-tag-wrong'>Ashanti</span>. Il primo album da solista, Dangerously in Love, contiene Crazy in Love, realizzata con Jay-Z, che sarebbe poi diventato suo marito. Per il disco I Am... Sasha Fierce ha dato vita a un alter ego sul palco, chiamato appunto Sasha Fierce. Il singolo pi\u00f9 celebre dell'album \u00e8 Single Ladies, il cui video \u00e8 stato girato in <span class='ex-tag-wrong'>colori sgargianti</span> con due ballerine e una coreografia diventata virale. I fan di Beyonc\u00e9 si chiamano Beyhive, che significa 'alveare'. Nel 2016 ha pubblicato Lemonade, un album visivo uscito in esclusiva su <span class='ex-tag-wrong'>Spotify</span> e sul canale televisivo HBO, e nel 2018 il suo concerto al festival Coachella \u00e8 stato ribattezzato 'Beychella'."
      },
      500: {
        title: "WHITE GIRL MUSIC - 500 PUNTI - Le regine del Super Bowl",
        prompt:
          "Il Super Bowl \u00e8 anche un palco per le popstar. Beyonc\u00e9 si \u00e8 esibita nel 2013 allo stadio di Miami, riunendo per l'occasione le Destiny's Child. Due anni dopo \u00e8 toccato a Katy Perry, che ha aperto lo show a bordo di un leone dorato, ha cantato Roar e Firework e ha avuto come ospiti Lenny Kravitz e Missy Elliott. Beyonc\u00e9 \u00e8 tornata sul palco nel 2016, come ospite dello spettacolo dei U2, insieme a Bruno Mars. Nel 2023 \u00e8 stata la volta di Rihanna, che si \u00e8 esibita sospesa su piattaforme sollevate in aria, senza ospiti, in un medley dei suoi maggiori successi. Al termine dello spettacolo ha rivelato la sua seconda gravidanza, cosa che ha fatto molto discutere. Sia Katy Perry sia Rihanna si sono esibite nello stesso stadio, a Glendale, in Texas.",
        correction:
          "Il Super Bowl \u00e8 anche un palco per le popstar. Beyonc\u00e9 si \u00e8 esibita nel 2013 allo stadio di <span class='ex-tag-wrong'>Miami</span>, riunendo per l'occasione le Destiny's Child. Due anni dopo \u00e8 toccato a Katy Perry, che ha aperto lo show a bordo di un leone dorato, ha cantato Roar e Firework e ha avuto come ospiti Lenny Kravitz e Missy Elliott. Beyonc\u00e9 \u00e8 tornata sul palco nel 2016, come ospite dello spettacolo dei <span class='ex-tag-wrong'>U2</span>, insieme a Bruno Mars. Nel 2023 \u00e8 stata la volta di Rihanna, che si \u00e8 esibita sospesa su piattaforme sollevate in aria, senza ospiti, in un medley dei suoi maggiori successi. Al termine dello spettacolo ha rivelato la sua seconda gravidanza, cosa che ha fatto molto discutere. Sia Katy Perry sia Rihanna si sono esibite nello stesso stadio, a Glendale, in <span class='ex-tag-wrong'>Texas</span>."
      }
    }
  },
  {
    id: "cucine",
    label: "CUCINE DAL MONDO",
    levels: {
      200: {
        title: "CUCINE DAL MONDO - 200 PUNTI - Il sushi (Giappone)",
        prompt:
          "Il sushi \u00e8 uno dei piatti pi\u00f9 famosi della cucina giapponese, ma non \u00e8 sinonimo di pesce crudo: la sua vera base \u00e8 il riso, cotto e condito con olio, sale e un pizzico di zucchero. Il nigiri \u00e8 una polpetta di riso sormontata da una fetta di pesce o di un altro ingrediente, mentre il maki \u00e8 un rotolo di riso e ripieno avvolto in un foglio di alga nori. Il sashimi, invece, \u00e8 composto da fettine di pesce crudo servite con il riso, di solito accompagnate da salsa di soia. A completare il piatto ci sono il wasabi, una pasta verde e piccante ricavata dal peperoncino, e lo zenzero sottaceto, che serve a pulire il palato tra un assaggio e l'altro.",
        correction:
          "Il sushi \u00e8 uno dei piatti pi\u00f9 famosi della cucina giapponese, ma non \u00e8 sinonimo di pesce crudo: la sua vera base \u00e8 il riso, cotto e condito con <span class='ex-tag-wrong'>olio</span>, sale e un pizzico di zucchero. Il nigiri \u00e8 una polpetta di riso sormontata da una fetta di pesce o di un altro ingrediente, mentre il maki \u00e8 un rotolo di riso e ripieno avvolto in un foglio di alga nori. Il sashimi, invece, \u00e8 composto da fettine di pesce crudo servite <span class='ex-tag-wrong'>con il riso</span>, di solito accompagnate da salsa di soia. A completare il piatto ci sono il wasabi, una pasta verde e piccante ricavata dal <span class='ex-tag-wrong'>peperoncino</span>, e lo zenzero sottaceto, che serve a pulire il palato tra un assaggio e l'altro."
      },
      300: {
        title: "CUCINE DAL MONDO - 300 PUNTI - La cucina messicana",
        prompt:
          "La cucina messicana \u00e8 stata dichiarata patrimonio immateriale dell'umanit\u00e0 dall'UNESCO e si basa su ingredienti antichi come il mais, i fagioli e i peperoncini. Le tortillas tradizionali, che accompagnano quasi ogni piatto, sono fatte con farina di grano trattato con calce, e servono per preparare taco, quesadillas ed enchiladas. Il guacamole \u00e8 una salsa a base di avocado schiacciato con cipolla, coriandolo, lime e peperoncino. Tra i piatti pi\u00f9 celebri c'\u00e8 il mole poblano, una salsa densa e scura che, oltre a decine di spezie, contiene anche caff\u00e8, ed \u00e8 considerata uno dei piatti nazionali. Il burrito, tipico del nord del Paese, prende il nome dalla parola che in spagnolo indica il piccolo cavallo. La bevanda pi\u00f9 nota \u00e8 la tequila, ricavata dall'agave blu.",
        correction:
          "La cucina messicana \u00e8 stata dichiarata patrimonio immateriale dell'umanit\u00e0 dall'UNESCO e si basa su ingredienti antichi come il mais, i fagioli e i peperoncini. Le tortillas tradizionali, che accompagnano quasi ogni piatto, sono fatte con farina di <span class='ex-tag-wrong'>grano</span> trattato con calce, e servono per preparare taco, quesadillas ed enchiladas. Il guacamole \u00e8 una salsa a base di avocado schiacciato con cipolla, coriandolo, lime e peperoncino. Tra i piatti pi\u00f9 celebri c'\u00e8 il mole poblano, una salsa densa e scura che, oltre a decine di spezie, contiene anche <span class='ex-tag-wrong'>caff\u00e8</span>, ed \u00e8 considerata uno dei piatti nazionali. Il burrito, tipico del nord del Paese, prende il nome dalla parola che in spagnolo indica il piccolo <span class='ex-tag-wrong'>cavallo</span>. La bevanda pi\u00f9 nota \u00e8 la tequila, ricavata dall'agave blu."
      },
      400: {
        title: "CUCINE DAL MONDO - 400 PUNTI - La cucina indiana",
        prompt:
          "La cucina indiana \u00e8 famosa per l'uso sapiente delle spezie, e la parola 'curry' in realt\u00e0 indica genericamente un piatto in umido speziato, non una miscela unica. La spezia che d\u00e0 il caratteristico colore giallo a molti piatti \u00e8 la paprica, mentre il garam masala \u00e8 una miscela di spezie aromatiche che si aggiunge a fine cottura. Il riso pi\u00f9 usato \u00e8 il basmati, dal chicco lungo e profumato, e il pane pi\u00f9 comune \u00e8 il naan, che si cuoce nel tandoor, un forno cilindrico di metallo. Molti indiani non mangiano carne di manzo, perch\u00e9 la mucca \u00e8 considerata sacra dagli induisti, e nel Paese la cucina vegetariana \u00e8 molto diffusa, con piatti a base di lenticchie, come il dal, e di formaggio fresco, come il paneer. Tra le bevande, il lassi \u00e8 un rinfrescante frullato a base di latte di cocco, spesso aromatizzato con frutta o cardamomo.",
        correction:
          "La cucina indiana \u00e8 famosa per l'uso sapiente delle spezie, e la parola 'curry' in realt\u00e0 indica genericamente un piatto in umido speziato, non una miscela unica. La spezia che d\u00e0 il caratteristico colore giallo a molti piatti \u00e8 la <span class='ex-tag-wrong'>paprica</span>, mentre il garam masala \u00e8 una miscela di spezie aromatiche che si aggiunge a fine cottura. Il riso pi\u00f9 usato \u00e8 il basmati, dal chicco lungo e profumato, e il pane pi\u00f9 comune \u00e8 il naan, che si cuoce nel tandoor, un forno cilindrico di <span class='ex-tag-wrong'>metallo</span>. Molti indiani non mangiano carne di manzo, perch\u00e9 la mucca \u00e8 considerata sacra dagli induisti, e nel Paese la cucina vegetariana \u00e8 molto diffusa, con piatti a base di lenticchie, come il dal, e di formaggio fresco, come il paneer. Tra le bevande, il lassi \u00e8 un rinfrescante frullato a base di <span class='ex-tag-wrong'>latte di cocco</span>, spesso aromatizzato con frutta o cardamomo."
      },
      500: {
        title: "CUCINE DAL MONDO - 500 PUNTI - La cucina francese",
        prompt:
          "La cucina francese \u00e8 considerata una delle pi\u00f9 raffinate al mondo, tanto che il pasto gastronomico dei francesi \u00e8 stato riconosciuto dall'UNESCO patrimonio immateriale dell'umanit\u00e0. Il croissant, simbolo della colazione parigina, deriva in realt\u00e0 da un dolce francese, il kipferl, e fu reso popolare a Parigi da un panettiere stabilitosi in citt\u00e0 nell'Ottocento. Anche la baguette \u00e8 un'icona nazionale, e il suo metodo artigianale di preparazione \u00e8 tutelato come patrimonio dell'UNESCO. Tra i formaggi pi\u00f9 celebri c'\u00e8 il camembert, a pasta molle e crosta fiorita, prodotto in Provenza, mentre il piatto di verdure ratatouille arriva proprio dalla Provenza. Lo champagne pu\u00f2 chiamarsi cos\u00ec solo se \u00e8 prodotto nella regione dello Champagne, e in Francia nacquero anche le grandi salse madri codificate dallo chef Escoffier. Persino la guida gastronomica pi\u00f9 prestigiosa del mondo, la Guida Michelin, nacque da un'azienda di orologi, pensata per spingere gli automobilisti a viaggiare.",
        correction:
          "La cucina francese \u00e8 considerata una delle pi\u00f9 raffinate al mondo, tanto che il pasto gastronomico dei francesi \u00e8 stato riconosciuto dall'UNESCO patrimonio immateriale dell'umanit\u00e0. Il croissant, simbolo della colazione parigina, deriva in realt\u00e0 da un dolce <span class='ex-tag-wrong'>francese</span>, il kipferl, e fu reso popolare a Parigi da un panettiere stabilitosi in citt\u00e0 nell'Ottocento. Anche la baguette \u00e8 un'icona nazionale, e il suo metodo artigianale di preparazione \u00e8 tutelato come patrimonio dell'UNESCO. Tra i formaggi pi\u00f9 celebri c'\u00e8 il camembert, a pasta molle e crosta fiorita, prodotto in <span class='ex-tag-wrong'>Provenza</span>, mentre il piatto di verdure ratatouille arriva proprio dalla Provenza. Lo champagne pu\u00f2 chiamarsi cos\u00ec solo se \u00e8 prodotto nella regione dello Champagne, e in Francia nacquero anche le grandi salse madri codificate dallo chef Escoffier. Persino la guida gastronomica pi\u00f9 prestigiosa del mondo, la Guida Michelin, nacque da un'azienda di <span class='ex-tag-wrong'>orologi</span>, pensata per spingere gli automobilisti a viaggiare."
      }
    }
  },
  {
    id: "mare",
    label: "IN FONDO AL MAR",
    levels: {
      200: {
        title: "IN FONDO AL MAR - 200 PUNTI - Il pesce pagliaccio",
        prompt:
          "Il pesce pagliaccio \u00e8 uno dei pesci pi\u00f9 simpatici e riconoscibili delle barriere coralline, con il suo corpo arancione attraversato da strisce bianche. Vive nelle acque calde e poco profonde dell'Oceano Atlantico e dell'Oceano Indiano, in coppia o in piccoli gruppi, e passa quasi tutta la vita tra i tentacoli di un animale con cui ha un rapporto speciale. Questa convivenza \u00e8 un esempio di simbiosi: il pesce \u00e8 protetto da una sostanza che lo rende immune al veleno urticante dei tentacoli, e in cambio ripulisce e difende il suo ospite. L'ospite \u00e8 una medusa, che non \u00e8 un vero fiore ma un animale, parente stretto dei coralli. Il film Pixar Alla ricerca di Nemo ha reso famoso questo pesciolino, con pap\u00e0 Marlin che attraversa l'oceano per ritrovare il figlio e con la simpatica Dory, un pesce chirurgo blu con pochissima memoria. In ogni gruppo di pagliacci il pesce pi\u00f9 grande \u00e8 sempre una maschio, e se muore un maschio cambia sesso e ne prende il posto.",
        correction:
          "Il pesce pagliaccio \u00e8 uno dei pesci pi\u00f9 simpatici e riconoscibili delle barriere coralline, con il suo corpo arancione attraversato da strisce bianche. Vive nelle acque calde e poco profonde dell'<span class='ex-tag-wrong'>Oceano Atlantico</span> e dell'Oceano Indiano, in coppia o in piccoli gruppi, e passa quasi tutta la vita tra i tentacoli di un animale con cui ha un rapporto speciale. Questa convivenza \u00e8 un esempio di simbiosi: il pesce \u00e8 protetto da una sostanza che lo rende immune al veleno urticante dei tentacoli, e in cambio ripulisce e difende il suo ospite. L'ospite \u00e8 una <span class='ex-tag-wrong'>medusa</span>, che non \u00e8 un vero fiore ma un animale, parente stretto dei coralli. Il film Pixar Alla ricerca di Nemo ha reso famoso questo pesciolino, con pap\u00e0 Marlin che attraversa l'oceano per ritrovare il figlio e con la simpatica Dory, un pesce chirurgo blu con pochissima memoria. In ogni gruppo di pagliacci il pesce pi\u00f9 grande \u00e8 sempre una <span class='ex-tag-wrong'>maschio</span>, e se muore un maschio cambia sesso e ne prende il posto."
      },
      300: {
        title: "IN FONDO AL MAR - 300 PUNTI - Il cavalluccio marino",
        prompt:
          "Il cavalluccio marino \u00e8 uno degli animali pi\u00f9 strani e affascinanti dei mari poco profondi: nonostante l'aspetto bizzarro, con la testa da cavallo e il corpo a segmenti, \u00e8 a tutti gli effetti un mollusco. Nuota in posizione verticale, spingendosi con una piccola pinna sulla schiena che vibra rapidissima, e si ancora alle piante marine o ai coralli avvolgendo la coda, che \u00e8 prensile. Vive nelle acque tropicali e temperate di tutto il mondo, Mediterraneo compreso, dove si nasconde tra le praterie di posidonia e sa cambiare colore per mimetizzarsi. Non ha denti n\u00e9 stomaco e si nutre aspirando con il lungo muso, come con una cannuccia, piccole alghe e altri minuscoli animaletti. Una delle sue caratteristiche pi\u00f9 curiose riguarda la riproduzione: dopo un elegante balletto di corteggiamento, le uova vengono portate in una tasca sul ventre della femmina, che alla fine partorisce piccoli gi\u00e0 autonomi.",
        correction:
          "Il cavalluccio marino \u00e8 uno degli animali pi\u00f9 strani e affascinanti dei mari poco profondi: nonostante l'aspetto bizzarro, con la testa da cavallo e il corpo a segmenti, \u00e8 a tutti gli effetti un <span class='ex-tag-wrong'>mollusco</span>. Nuota in posizione verticale, spingendosi con una piccola pinna sulla schiena che vibra rapidissima, e si ancora alle piante marine o ai coralli avvolgendo la coda, che \u00e8 prensile. Vive nelle acque tropicali e temperate di tutto il mondo, Mediterraneo compreso, dove si nasconde tra le praterie di posidonia e sa cambiare colore per mimetizzarsi. Non ha denti n\u00e9 stomaco e si nutre aspirando con il lungo muso, come con una cannuccia, <span class='ex-tag-wrong'>piccole alghe</span> e altri minuscoli animaletti. Una delle sue caratteristiche pi\u00f9 curiose riguarda la riproduzione: dopo un elegante balletto di corteggiamento, le uova vengono portate in una tasca sul ventre della <span class='ex-tag-wrong'>femmina</span>, che alla fine partorisce piccoli gi\u00e0 autonomi."
      },
      400: {
        title: "IN FONDO AL MAR - 400 PUNTI - Le tartarughe marine",
        prompt:
          "Le tartarughe marine passano quasi tutta la vita in mare, ma ogni femmina torna a deporre le uova sulla spiaggia dove \u00e8 nata. La specie pi\u00f9 comune nel Mediterraneo, che nidifica anche sulle coste italiane, \u00e8 la Chelonia mydas, riconoscibile dal grosso capo e dal carapace marrone-rossiccio. A differenza delle tartarughe di terra, non possono ritirare testa e zampe nel guscio, ma le loro zampe si sono trasformate in robuste pinne che le rendono nuotatrici eleganti. Le uova vengono deposte in una buca scavata nella sabbia, e una curiosit\u00e0 riguarda il sesso dei piccoli: dipende dalla temperatura del nido, e pi\u00f9 la sabbia \u00e8 calda, pi\u00f9 nascono maschi. Da adulte rischiano di scambiare i sacchetti di plastica per prede, ed \u00e8 anche per questo che oggi \u00e8 importante proteggere i nidi e ripulire le spiagge. Quando schiudono, i piccoli si dirigono verso il mare seguendo il rumore delle onde, per questo le luci artificiali sulle spiagge possono disorientarli.",
        correction:
          "Le tartarughe marine passano quasi tutta la vita in mare, ma ogni femmina torna a deporre le uova sulla spiaggia dove \u00e8 nata. La specie pi\u00f9 comune nel Mediterraneo, che nidifica anche sulle coste italiane, \u00e8 la <span class='ex-tag-wrong'>Chelonia mydas</span>, riconoscibile dal grosso capo e dal carapace marrone-rossiccio. A differenza delle tartarughe di terra, non possono ritirare testa e zampe nel guscio, ma le loro zampe si sono trasformate in robuste pinne che le rendono nuotatrici eleganti. Le uova vengono deposte in una buca scavata nella sabbia, e una curiosit\u00e0 riguarda il sesso dei piccoli: dipende dalla temperatura del nido, e pi\u00f9 la sabbia \u00e8 calda, pi\u00f9 nascono <span class='ex-tag-wrong'>maschi</span>. Da adulte rischiano di scambiare i sacchetti di plastica per prede, ed \u00e8 anche per questo che oggi \u00e8 importante proteggere i nidi e ripulire le spiagge. Quando schiudono, i piccoli si dirigono verso il mare seguendo <span class='ex-tag-wrong'>il rumore delle onde</span>, per questo le luci artificiali sulle spiagge possono disorientarli."
      },
      500: {
        title: "IN FONDO AL MAR - 500 PUNTI - La Posidonia",
        prompt:
          "La Posidonia oceanica \u00e8 una delle protagoniste dei fondali bassi del Mediterraneo, anche se molti la scambiano per un'alga. In realt\u00e0 \u00e8 una pianta vera e propria, con radici, rizomi e lunghe foglie a nastro, e in autunno non produce mai fiori. \u00c8 una specie endemica del Mar Mediterraneo, cio\u00e8 non esiste in nessun altro mare del mondo, e forma vaste praterie sommerse che producono ossigeno, offrono rifugio e luogo di nascita a moltissimi pesci e proteggono le coste attenuando la forza delle onde. Cresce molto lentamente e per questo \u00e8 protetta da leggi specifiche. Quando le foglie secche si accumulano sulle spiagge formano le cosiddette banquettes, che proteggono la sabbia dall'erosione estiva, mentre le fibre che le onde arrotolano danno vita alle egagropili, le palline marroni che si trovano sulla riva. In primavera la pianta produce anche frutti galleggianti, chiamati castagne di mare, che galleggiano sulla superficie finch\u00e9 non si aprono.",
        correction:
          "La Posidonia oceanica \u00e8 una delle protagoniste dei fondali bassi del Mediterraneo, anche se molti la scambiano per un'alga. In realt\u00e0 \u00e8 una pianta vera e propria, con radici, rizomi e lunghe foglie a nastro, e in autunno <span class='ex-tag-wrong'>non produce mai fiori</span>. \u00c8 una specie endemica del Mar Mediterraneo, cio\u00e8 non esiste in nessun altro mare del mondo, e forma vaste praterie sommerse che producono ossigeno, offrono rifugio e luogo di nascita a moltissimi pesci e proteggono le coste attenuando la forza delle onde. Cresce molto lentamente e per questo \u00e8 protetta da leggi specifiche. Quando le foglie secche si accumulano sulle spiagge formano le cosiddette banquettes, che proteggono la sabbia dall'erosione <span class='ex-tag-wrong'>estiva</span>, mentre le fibre che le onde arrotolano danno vita alle egagropili, le palline marroni che si trovano sulla riva. In primavera la pianta produce anche frutti galleggianti, chiamati <span class='ex-tag-wrong'>castagne di mare</span>, che galleggiano sulla superficie finch\u00e9 non si aprono."
      }
    }
  },
  {
    id: "film",
    label: "FILM ROMANTICI",
    levels: {
      200: {
        title: "FILM ROMANTICI - 200 PUNTI - Pretty Woman",
        prompt:
          "Pretty Woman \u00e8 la commedia romantica del 1990, diretta da Steven Spielberg, che ha reso celebre Julia Roberts nei panni di Vivian Ward, una ragazza dal cuore d'oro che vive a Los Angeles. Per una serata il ricco uomo d'affari Edward Lewis, interpretato da Richard Gere, la ingaggia come accompagnatrice, ma i due finiscono per innamorarsi nel corso di una settimana. Edward alloggia in un lussuoso albergo di Las Vegas, dove Vivian conosce il gentile direttore e impara le buone maniere, e per trasformarla in una signora la porta a fare shopping a Rodeo Drive. In una celebre scena la porta persino all'opera, dove assistono a La Traviata di Verdi, e Vivian si commuove. La colonna sonora comprende la celebre Oh, Pretty Woman, cantata da Elvis Presley.",
        correction:
          "Pretty Woman \u00e8 la commedia romantica del 1990, diretta da <span class='ex-tag-wrong'>Steven Spielberg</span>, che ha reso celebre Julia Roberts nei panni di Vivian Ward, una ragazza dal cuore d'oro che vive a Los Angeles. Per una serata il ricco uomo d'affari Edward Lewis, interpretato da Richard Gere, la ingaggia come accompagnatrice, ma i due finiscono per innamorarsi nel corso di una settimana. Edward alloggia in un lussuoso albergo di <span class='ex-tag-wrong'>Las Vegas</span>, dove Vivian conosce il gentile direttore e impara le buone maniere, e per trasformarla in una signora la porta a fare shopping a Rodeo Drive. In una celebre scena la porta persino all'opera, dove assistono a La Traviata di Verdi, e Vivian si commuove. La colonna sonora comprende la celebre Oh, Pretty Woman, cantata da <span class='ex-tag-wrong'>Elvis Presley</span>."
      },
      300: {
        title: "FILM ROMANTICI - 300 PUNTI - Dirty Dancing",
        prompt:
          "Dirty Dancing \u00e8 il film del 1987 ambientato nell'estate del 1963, in un resort per famiglie nei monti Appalachi. La protagonista \u00e8 Frances, detta Baby, una ragazza timida figlia di un medico, che durante la vacanza si innamora di Johnny Castle, il bellissimo istruttore di ballo del villaggio, interpretato da Tom Cruise. Per aiutare un'altra ballerina in difficolt\u00e0, Baby si offre di sostituirla nel numero finale e impara a ballare. Il film \u00e8 ricordato anche per la colonna sonora, fatta di brani degli anni Sessanta. La scena pi\u00f9 celebre \u00e8 la 'presa in volo', che Johnny e Baby provano a lungo in una palestra per vincere la paura di cadere. Il film si chiude con il ballo finale sulle note di (I've Had) The Time of My Life, mentre risuona la battuta 'Nessuno pu\u00f2 mettere Baby in un angolo'.",
        correction:
          "Dirty Dancing \u00e8 il film del 1987 ambientato nell'estate del 1963, in un resort per famiglie nei monti <span class='ex-tag-wrong'>Appalachi</span>. La protagonista \u00e8 Frances, detta Baby, una ragazza timida figlia di un medico, che durante la vacanza si innamora di Johnny Castle, il bellissimo istruttore di ballo del villaggio, interpretato da <span class='ex-tag-wrong'>Tom Cruise</span>. Per aiutare un'altra ballerina in difficolt\u00e0, Baby si offre di sostituirla nel numero finale e impara a ballare. Il film \u00e8 ricordato anche per la colonna sonora, fatta di brani degli anni Sessanta. La scena pi\u00f9 celebre \u00e8 la 'presa in volo', che Johnny e Baby provano a lungo in <span class='ex-tag-wrong'>una palestra</span> per vincere la paura di cadere. Il film si chiude con il ballo finale sulle note di (I've Had) The Time of My Life, mentre risuona la battuta 'Nessuno pu\u00f2 mettere Baby in un angolo'."
      },
      400: {
        title: "FILM ROMANTICI - 400 PUNTI - Colazione da Tiffany",
        prompt:
          "Colazione da Tiffany \u00e8 un film del 1961 tratto dal romanzo breve di Ernest Hemingway, con Audrey Hepburn nel ruolo di Holly Golightly, una giovane elegante e stravagante che vive a New York. La scena iniziale, in cui Holly mangia un croissant davanti alla vetrina del celebre negozio di gioielli Tiffany all'alba, \u00e8 diventata un'icona. Nel film un aspirante scrittore, Paul, interpretato da Marlon Brando, si trasferisce nel suo stesso palazzo e se ne innamora. Holly ha anche un gatto che chiama semplicemente Gatto, perch\u00e9 dice di non averne il diritto di dargli un nome. Il film \u00e8 noto anche per l'abito nero di Givenchy indossato da Audrey Hepburn e per la canzone Moon River, composta da Burt Bacharach, che Holly canta suonando la chitarra.",
        correction:
          "Colazione da Tiffany \u00e8 un film del 1961 tratto dal romanzo breve di <span class='ex-tag-wrong'>Ernest Hemingway</span>, con Audrey Hepburn nel ruolo di Holly Golightly, una giovane elegante e stravagante che vive a New York. La scena iniziale, in cui Holly mangia un croissant davanti alla vetrina del celebre negozio di gioielli Tiffany all'alba, \u00e8 diventata un'icona. Nel film un aspirante scrittore, Paul, interpretato da <span class='ex-tag-wrong'>Marlon Brando</span>, si trasferisce nel suo stesso palazzo e se ne innamora. Holly ha anche un gatto che chiama semplicemente Gatto, perch\u00e9 dice di non averne il diritto di dargli un nome. Il film \u00e8 noto anche per l'abito nero di Givenchy indossato da Audrey Hepburn e per la canzone Moon River, composta da <span class='ex-tag-wrong'>Burt Bacharach</span>, che Holly canta suonando la chitarra."
      },
      500: {
        title: "FILM ROMANTICI - 500 PUNTI - Casablanca",
        prompt:
          "Casablanca \u00e8 un film del 1942, diretto da Michael Curtiz e ambientato durante la seconda guerra mondiale nella citt\u00e0 marocchina da cui prende il nome, dove si incrociano profughi in fuga dall'Europa. Il protagonista, Rick Blaine, cinico proprietario del locale Rick's Caf\u00e9 Am\u00e9ricain, \u00e8 interpretato da Cary Grant, mentre la donna che ha amato a Parigi, Ilsa Lund, ha il volto di Ingrid Bergman. Ilsa arriva a Casablanca insieme al marito, il capo della resistenza Victor Laszlo, in cerca di due lasciapassare. Nel locale il pianista Louis suona As Time Goes By, la canzone legata ai ricordi di Rick e Ilsa a Parigi. La scena finale, in cui Rick lascia partire Ilsa insieme al marito, \u00e8 ambientata in una stazione ferroviaria avvolto dalla nebbia, e si chiude con la celebre frase di Rick sull'inizio di una bella amicizia. Il film ha vinto l'Oscar come miglior film.",
        correction:
          "Casablanca \u00e8 un film del 1942, diretto da Michael Curtiz e ambientato durante la seconda guerra mondiale nella citt\u00e0 marocchina da cui prende il nome, dove si incrociano profughi in fuga dall'Europa. Il protagonista, Rick Blaine, cinico proprietario del locale Rick's Caf\u00e9 Am\u00e9ricain, \u00e8 interpretato da <span class='ex-tag-wrong'>Cary Grant</span>, mentre la donna che ha amato a Parigi, Ilsa Lund, ha il volto di Ingrid Bergman. Ilsa arriva a Casablanca insieme al marito, il capo della resistenza Victor Laszlo, in cerca di due lasciapassare. Nel locale il pianista <span class='ex-tag-wrong'>Louis</span> suona As Time Goes By, la canzone legata ai ricordi di Rick e Ilsa a Parigi. La scena finale, in cui Rick lascia partire Ilsa insieme al marito, \u00e8 ambientata in <span class='ex-tag-wrong'>una stazione ferroviaria</span> avvolto dalla nebbia, e si chiude con la celebre frase di Rick sull'inizio di una bella amicizia. Il film ha vinto l'Oscar come miglior film."
      }
    }
  },
  {
    id: "gambling",
    label: "GAMBLING",
    levels: {
      200: {
        title: "GAMBLING - 200 PUNTI - Il Sistema Solare (Scienza)",
        prompt:
          "Il Sistema Solare \u00e8 formato dal Sole, una stella al centro, e da otto pianeti che gli girano intorno. Il pianeta pi\u00f9 caldo \u00e8 Mercurio, a causa del suo spesso strato di atmosfera che trattiene il calore. La Terra \u00e8 il terzo pianeta, mentre Marte \u00e8 chiamato il pianeta rosso a causa dell'ossido di carbonio presente sul suolo. Il pi\u00f9 grande di tutti \u00e8 Giove, famoso per la Grande Macchia Rossa, una gigantesca tempesta che dura da secoli. Saturno \u00e8 celebre per i suoi anelli, formati da ghiaccio e rocce, e Urano ruota quasi sdraiato su un fianco. Nel 2006 Plutone \u00e8 stato declassato da pianeta a satellite.",
        correction:
          "Il Sistema Solare \u00e8 formato dal Sole, una stella al centro, e da otto pianeti che gli girano intorno. Il pianeta pi\u00f9 caldo \u00e8 <span class='ex-tag-wrong'>Mercurio</span>, a causa del suo spesso strato di atmosfera che trattiene il calore. La Terra \u00e8 il terzo pianeta, mentre Marte \u00e8 chiamato il pianeta rosso a causa dell'ossido di <span class='ex-tag-wrong'>carbonio</span> presente sul suolo. Il pi\u00f9 grande di tutti \u00e8 Giove, famoso per la Grande Macchia Rossa, una gigantesca tempesta che dura da secoli. Saturno \u00e8 celebre per i suoi anelli, formati da ghiaccio e rocce, e Urano ruota quasi sdraiato su un fianco. Nel 2006 Plutone \u00e8 stato declassato da pianeta a <span class='ex-tag-wrong'>satellite</span>."
      },
      300: {
        title: "GAMBLING - 300 PUNTI - Leonardo da Vinci (Arte)",
        prompt:
          "Leonardo da Vinci \u00e8 stato uno dei pi\u00f9 grandi geni del Rinascimento: pittore, scienziato, inventore e ingegnere. \u00c8 nato a Vinci, un paese vicino a Siena, e ha lavorato a lungo a Milano al servizio di Ludovico il Moro. Nel refettorio del convento di Santa Maria delle Grazie, a Firenze, ha dipinto L'Ultima Cena, una delle opere pi\u00f9 famose della storia dell'arte. Nei suoi taccuini scriveva da destra a sinistra, in modo speculare, e li riempiva di studi di anatomia, macchine volanti e progetti di ponti. Il ritratto di Monna Lisa, detto la Gioconda, oggi \u00e8 esposto agli Uffizi, a Parigi, e Leonardo mor\u00ec in Francia, ospite del re Francesco I.",
        correction:
          "Leonardo da Vinci \u00e8 stato uno dei pi\u00f9 grandi geni del Rinascimento: pittore, scienziato, inventore e ingegnere. \u00c8 nato a Vinci, un paese vicino a <span class='ex-tag-wrong'>Siena</span>, e ha lavorato a lungo a Milano al servizio di Ludovico il Moro. Nel refettorio del convento di Santa Maria delle Grazie, a <span class='ex-tag-wrong'>Firenze</span>, ha dipinto L'Ultima Cena, una delle opere pi\u00f9 famose della storia dell'arte. Nei suoi taccuini scriveva da destra a sinistra, in modo speculare, e li riempiva di studi di anatomia, macchine volanti e progetti di ponti. Il ritratto di Monna Lisa, detto la Gioconda, oggi \u00e8 esposto <span class='ex-tag-wrong'>agli Uffizi</span>, a Parigi, e Leonardo mor\u00ec in Francia, ospite del re Francesco I."
      },
      400: {
        title: "GAMBLING - 400 PUNTI - Harry Potter (Libri e cinema)",
        prompt:
          "Harry Potter \u00e8 la celebre saga fantasy scritta da J.K. Rowling, che racconta le avventure di un giovane mago alla scuola di magia e stregoneria di Hogwarts, in Galles. Il primo libro \u00e8 Harry Potter e la pietra filosofale. Per raggiungere Hogwarts gli studenti prendono l'Hogwarts Express dal binario nove e tre quarti della stazione londinese di Paddington, nascosto tra i binari nove e dieci. All'arrivo il Cappello Parlante smista i nuovi alunni in quattro case: Grifondoro, Serpeverde, Corvonero e Tassorosso. Harry, che ha una cicatrice a forma di fulmine sulla fronte, entra a far parte della squadra di Quidditch di Grifondoro nel ruolo di Battitore, cio\u00e8 colui che deve catturare il Boccino d'Oro. La sua bacchetta, di agrifoglio, ha al suo interno una piuma di fenice, la stessa del suo nemico Voldemort.",
        correction:
          "Harry Potter \u00e8 la celebre saga fantasy scritta da J.K. Rowling, che racconta le avventure di un giovane mago alla scuola di magia e stregoneria di Hogwarts, <span class='ex-tag-wrong'>in Galles</span>. Il primo libro \u00e8 Harry Potter e la pietra filosofale. Per raggiungere Hogwarts gli studenti prendono l'Hogwarts Express dal binario nove e tre quarti della stazione londinese di <span class='ex-tag-wrong'>Paddington</span>, nascosto tra i binari nove e dieci. All'arrivo il Cappello Parlante smista i nuovi alunni in quattro case: Grifondoro, Serpeverde, Corvonero e Tassorosso. Harry, che ha una cicatrice a forma di fulmine sulla fronte, entra a far parte della squadra di Quidditch di Grifondoro nel ruolo di <span class='ex-tag-wrong'>Battitore</span>, cio\u00e8 colui che deve catturare il Boccino d'Oro. La sua bacchetta, di agrifoglio, ha al suo interno una piuma di fenice, la stessa del suo nemico Voldemort."
      },
      500: {
        title: "GAMBLING - 500 PUNTI - Il Muro di Berlino (Storia)",
        prompt:
          "Dopo la seconda guerra mondiale Berlino era divisa in settori controllati da Stati Uniti, Regno Unito, Francia e Unione Sovietica. Il Muro fu costruito nel 1961 dalla Germania Ovest per impedire ai suoi cittadini di fuggire verso la parte occidentale della citt\u00e0. Uno dei punti di passaggio pi\u00f9 famosi era Checkpoint Charlie, dove si fronteggiarono pi\u00f9 volte carri armati americani e sovietici. Nel 1963 il presidente americano Ronald Reagan visit\u00f2 Berlino Ovest e pronunci\u00f2 la celebre frase 'Ich bin ein Berliner', mentre nel 1987 fu Reagan a rivolgersi a Gorbaciov davanti alla Porta di Brandeburgo, chiedendogli di abbattere il muro. La notte del 9 novembre 1989 il portavoce del governo Erich Honecker annunci\u00f2 in conferenza stampa che i viaggi verso l'Ovest sarebbero stati liberi 'subito', e migliaia di berlinesi si riversarono ai varchi. La riunificazione tedesca fu completata il 3 ottobre 1990.",
        correction:
          "Dopo la seconda guerra mondiale Berlino era divisa in settori controllati da Stati Uniti, Regno Unito, Francia e Unione Sovietica. Il Muro fu costruito nel 1961 dalla <span class='ex-tag-wrong'>Germania Ovest</span> per impedire ai suoi cittadini di fuggire verso la parte occidentale della citt\u00e0. Uno dei punti di passaggio pi\u00f9 famosi era Checkpoint Charlie, dove si fronteggiarono pi\u00f9 volte carri armati americani e sovietici. Nel 1963 il presidente americano <span class='ex-tag-wrong'>Ronald Reagan</span> visit\u00f2 Berlino Ovest e pronunci\u00f2 la celebre frase 'Ich bin ein Berliner', mentre nel 1987 fu Reagan a rivolgersi a Gorbaciov davanti alla Porta di Brandeburgo, chiedendogli di abbattere il muro. La notte del 9 novembre 1989 il portavoce del governo <span class='ex-tag-wrong'>Erich Honecker</span> annunci\u00f2 in conferenza stampa che i viaggi verso l'Ovest sarebbero stati liberi 'subito', e migliaia di berlinesi si riversarono ai varchi. La riunificazione tedesca fu completata il 3 ottobre 1990."
      }
    }
  }
];

// =========================================================================
// 2. LOGICA DI GIOCO
// =========================================================================
const scores = { yellow: 0, green: 0, blue: 0, pink: 0 };
let teamNamesLocked = false;
const cardStages = {};
musicCategories.forEach((c) => { cardStages[c.id] = 0; });

const playedCells = {};
let activeLevel = null;
let showLevelCorrection = false;

const gamblingRoundSessions = {};
let gamblingSetupDraft = null;

function getTeamPoints(teamKey) {
  return Number(scores[teamKey] ?? 0);
}

function getGamblingMaxStake(levelPts, callerKey) {
  const baseL = Number(levelPts) || 200;
  const callerPts = Math.max(0, getTeamPoints(callerKey));
  return Math.max(0, Math.min(baseL * 10, callerPts));
}

function getEligibleCallers(levelPts) {
  const baseL = Number(levelPts) || 200;
  return ["yellow", "green", "blue", "pink"].filter((k) => getTeamPoints(k) >= baseL);
}

function sanitizeGamblingDraft(draft) {
  if (!draft) return null;
  const baseL = Number(draft.baseLevel) || 200;
  const eligible = getEligibleCallers(baseL);
  let caller = draft.caller;
  if (!caller || !eligible.includes(caller)) {
    caller = eligible[0] || null;
  }

  const maxStake = caller ? getGamblingMaxStake(baseL, caller) : 0;
  let stake = Number(draft.stake);
  if (!Number.isFinite(stake)) stake = caller ? Math.min(baseL, maxStake) : 0;
  stake = Math.max(0, Math.min(maxStake, Math.round(stake)));

  const manualStates = draft.manualStates || {};
  const participants = {};
  ["yellow", "green", "blue", "pink"].forEach((tKey) => {
    if (!caller) {
      participants[tKey] = false;
      return;
    }
    if (tKey === caller) {
      participants[tKey] = true;
      return;
    }
    const pts = getTeamPoints(tKey);
    if (stake <= 0 || pts < stake) {
      participants[tKey] = false;
    } else if (typeof manualStates[tKey] === "boolean") {
      participants[tKey] = manualStates[tKey];
    } else {
      participants[tKey] = true;
    }
  });

  return {
    catId: draft.catId,
    baseLevel: baseL,
    caller,
    stake,
    maxStake,
    manualStates,
    participants
  };
}

function openGamblingSetupModal(catId, pts) {
  const cat = BOARD_CATEGORIES.find((c) => c.id === catId);
  if (!cat || !cat.levels[pts]) return;

  const existing = gamblingRoundSessions[cellKey(catId, pts)];
  const eligible = getEligibleCallers(pts);
  const initialCaller = existing?.caller && eligible.includes(existing.caller)
    ? existing.caller
    : (eligible[0] || null);
  const initialMax = initialCaller ? getGamblingMaxStake(pts, initialCaller) : 0;
  const initialStake = existing?.stake != null
    ? Math.max(0, Math.min(initialMax, Number(existing.stake) || 0))
    : (initialCaller ? Math.min(pts, initialMax) : 0);

  gamblingSetupDraft = sanitizeGamblingDraft({
    catId,
    baseLevel: pts,
    caller: initialCaller,
    stake: initialStake,
    manualStates: existing?.manualStates ? { ...existing.manualStates } : {}
  });

  const modal = document.getElementById("gambling-setup-modal");
  if (!modal) {
    launchLevelScreen(catId, pts);
    return;
  }

  renderGamblingSetupModal();
  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-open"));
}

function closeGamblingSetupModal() {
  const modal = document.getElementById("gambling-setup-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.hidden = true;
  gamblingSetupDraft = null;
}

function selectGamblingCaller(teamKey) {
  if (!gamblingSetupDraft) return;
  const baseL = gamblingSetupDraft.baseLevel;
  if (getTeamPoints(teamKey) < baseL) return;

  const newMax = getGamblingMaxStake(baseL, teamKey);
  const nextStake = gamblingSetupDraft.stake > 0
    ? Math.min(gamblingSetupDraft.stake, newMax)
    : Math.min(baseL, newMax);

  gamblingSetupDraft = sanitizeGamblingDraft({
    ...gamblingSetupDraft,
    caller: teamKey,
    stake: nextStake
  });
  renderGamblingSetupModal();
}

function onGamblingStakeInput(rawVal) {
  if (!gamblingSetupDraft) return;
  const parsed = parseInt(String(rawVal || "0"), 10);
  const clamped = Number.isFinite(parsed)
    ? Math.max(0, Math.min(gamblingSetupDraft.maxStake, parsed))
    : 0;
  gamblingSetupDraft = sanitizeGamblingDraft({
    ...gamblingSetupDraft,
    stake: clamped
  });
  renderGamblingParticipantsOnly();
  updateGamblingStakeMetaAndConfirm();
}

function setGamblingPreset(mode) {
  if (!gamblingSetupDraft || !gamblingSetupDraft.caller) return;
  const baseL = gamblingSetupDraft.baseLevel;
  const maxS = gamblingSetupDraft.maxStake;
  let target = baseL;
  if (mode === "min") {
    target = Math.min(baseL, maxS);
  } else if (mode === "half") {
    const rawHalf = Math.round(maxS / 2 / 50) * 50 || Math.round(maxS / 2);
    target = Math.max(Math.min(baseL, maxS), Math.min(maxS, rawHalf));
  } else if (mode === "max") {
    target = maxS;
  }

  gamblingSetupDraft = sanitizeGamblingDraft({
    ...gamblingSetupDraft,
    stake: target
  });
  renderGamblingSetupModal();
}

function toggleGamblingParticipant(teamKey) {
  if (!gamblingSetupDraft) return;
  if (teamKey === gamblingSetupDraft.caller) return;
  const pts = getTeamPoints(teamKey);
  const stake = gamblingSetupDraft.stake;
  if (stake <= 0 || pts < stake) return;

  const currentIn = Boolean(gamblingSetupDraft.participants[teamKey]);
  gamblingSetupDraft.manualStates[teamKey] = !currentIn;
  gamblingSetupDraft = sanitizeGamblingDraft(gamblingSetupDraft);
  renderGamblingParticipantsOnly();
  updateGamblingStakeMetaAndConfirm();
}

function updateGamblingStakeMetaAndConfirm() {
  if (!gamblingSetupDraft) return;
  const metaEl = document.getElementById("gambling-stake-meta");
  const confirmBtn = document.getElementById("gambling-confirm-btn");
  const activeCount = ["yellow", "green", "blue", "pink"].filter(
    (k) => gamblingSetupDraft.participants[k]
  ).length;

  if (metaEl) {
    if (!gamblingSetupDraft.caller) {
      metaEl.textContent = "Nessuna squadra ha abbastanza punti per il minimo del livello.";
    } else {
      metaEl.textContent =
        "Minimo livello: " + gamblingSetupDraft.baseLevel + " pt · Tetto max: " + gamblingSetupDraft.maxStake + " pt";
    }
  }

  if (confirmBtn) {
    const canConfirm = Boolean(gamblingSetupDraft.caller) && gamblingSetupDraft.stake > 0 && activeCount > 0;
    confirmBtn.disabled = !canConfirm;
  }
}

function renderGamblingParticipantsOnly() {
  const listEl = document.getElementById("gambling-participants-list");
  if (!listEl || !gamblingSetupDraft) return;

  const { caller, stake } = gamblingSetupDraft;

  listEl.innerHTML = ["yellow", "green", "blue", "pink"].map((teamKey) => {
    const label = GAME_CONFIG.teams[teamKey]?.label || teamKey;
    const pts = getTeamPoints(teamKey);
    const isCaller = teamKey === caller;
    const enoughFunds = stake > 0 && pts >= stake;
    const isIn = Boolean(gamblingSetupDraft.participants[teamKey]);

    let statusBadge = "";
    let stateClass = "";
    let disabledAttr = "";
    let clickAttr = "";

    if (!caller) {
      stateClass = " is-muted is-locked";
      statusBadge = "Muto (nessun caller)";
      disabledAttr = "disabled";
    } else if (isCaller) {
      stateClass = " is-caller is-active-seat";
      statusBadge = "Caller · Partecipa";
      disabledAttr = "disabled";
    } else if (!enoughFunds) {
      stateClass = " is-muted is-locked";
      statusBadge = "Fondi insufficienti (Muto)";
      disabledAttr = "disabled";
    } else if (isIn) {
      stateClass = " is-active-seat";
      statusBadge = "Partecipa";
      clickAttr = 'onclick="toggleGamblingParticipant(\'' + teamKey + '\')"';
    } else {
      stateClass = " is-muted";
      statusBadge = "Muto / Fuori";
      clickAttr = 'onclick="toggleGamblingParticipant(\'' + teamKey + '\')"';
    }

    return (
      '<button type="button" class="gambling-participant-row team-' + teamKey + stateClass + '" ' +
        disabledAttr + " " + clickAttr + ">" +
        '<div class="gambling-p-left">' +
          '<span class="gambling-dot"></span>' +
          '<span class="gambling-p-name">' + label + "</span>" +
          '<span class="gambling-p-pts">' + pts + " pt</span>" +
        "</div>" +
        '<span class="gambling-p-status">' + statusBadge + "</span>" +
      "</button>"
    );
  }).join("");
}

function renderGamblingSetupModal() {
  if (!gamblingSetupDraft) return;
  const { catId, baseLevel, caller, stake, maxStake } = gamblingSetupDraft;
  const cat = BOARD_CATEGORIES.find((c) => c.id === catId);

  const titleEl = document.getElementById("gambling-modal-title");
  if (titleEl) {
    titleEl.textContent = (cat ? cat.label : "GAMBLING") + " · Livello base " + baseLevel + " pt";
  }

  const callerListEl = document.getElementById("gambling-caller-list");
  if (callerListEl) {
    callerListEl.innerHTML = ["yellow", "green", "blue", "pink"].map((teamKey) => {
      const label = GAME_CONFIG.teams[teamKey]?.label || teamKey;
      const pts = getTeamPoints(teamKey);
      const eligible = pts >= baseLevel;
      const selected = caller === teamKey;
      const cls =
        "gambling-caller-btn team-" + teamKey +
        (selected ? " is-selected" : "") +
        (!eligible ? " is-disabled" : "");
      const subText = eligible
        ? pts + " pt"
        : pts + " pt (Min. " + baseLevel + " pt)";

      return (
        '<button type="button" class="' + cls + '" ' +
          (!eligible ? "disabled " : "") +
          'onclick="selectGamblingCaller(\'' + teamKey + '\')">' +
          '<span class="gambling-caller-name">' + label + "</span>" +
          '<span class="gambling-caller-bal">' + subText + "</span>" +
        "</button>"
      );
    }).join("");
  }

  const inputEl = document.getElementById("gambling-stake-input");
  if (inputEl) {
    inputEl.max = String(maxStake);
    inputEl.disabled = !caller || maxStake <= 0;
    inputEl.value = String(stake);
  }

  document.querySelectorAll("#gambling-setup-modal .gambling-preset-btn").forEach((btn) => {
    btn.disabled = !caller || maxStake <= 0;
  });

  renderGamblingParticipantsOnly();
  updateGamblingStakeMetaAndConfirm();
}

function confirmGamblingSetup() {
  if (!gamblingSetupDraft) return;
  const clean = sanitizeGamblingDraft(gamblingSetupDraft);
  if (!clean.caller || clean.stake <= 0) return;

  const activeCount = ["yellow", "green", "blue", "pink"].filter((k) => clean.participants[k]).length;
  if (activeCount <= 0) return;

  const session = {
    catId: clean.catId,
    baseLevel: clean.baseLevel,
    caller: clean.caller,
    stake: clean.stake,
    manualStates: { ...clean.manualStates },
    participants: { ...clean.participants }
  };

  gamblingRoundSessions[cellKey(clean.catId, clean.baseLevel)] = session;
  const targetCatId = clean.catId;
  const targetPts = clean.baseLevel;
  closeGamblingSetupModal();
  launchLevelScreen(targetCatId, targetPts, session);
}

function getActiveGamblingSession(catId, pts) {
  if (catId !== "gambling") return null;
  return gamblingRoundSessions[cellKey(catId, pts)] || null;
}

function applyGamblingMutePenalty(teamKey) {
  if (!activeLevel || activeLevel.catId !== "gambling") return;
  const session = getActiveGamblingSession(activeLevel.catId, activeLevel.pts);
  if (!session) return;
  adjustScore(teamKey, -Math.abs(session.stake));
}



let gameLoopAudio = null;
let introAudio = null;
let introRafId = null;
let introStartTs = 0;
let introRunning = false;
let introFinished = false;
let introTimers = [];
let manualScene = 1;
let titleRevealed = false;
let exampleStepIndex = 0;

function resetMusicHook() {
  document.getElementById("pre-know-cats")?.classList.remove("is-shown");
  document.getElementById("pre-what-game")?.classList.remove("is-shown");
}

function showMusicHook() {
  document.getElementById("pre-know-cats")?.classList.add("is-shown");
  document.getElementById("pre-what-game")?.classList.add("is-shown");
}

function resolveMediaUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();

  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch && fileMatch[1]) {
    return "https://drive.google.com/uc?export=download&id=" + fileMatch[1];
  }

  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (queryMatch && queryMatch[1]) {
    return "https://drive.google.com/uc?export=download&id=" + queryMatch[1];
  }

  return trimmed;
}

function formatClock(sec) {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = String(Math.floor(clamped / 60)).padStart(2, "0");
  const secs = String(clamped % 60).padStart(2, "0");
  return mins + ":" + secs;
}

function setTopBrandText(text, revealed) {
  const brand = document.getElementById("top-brand");
  if (!brand) return;
  brand.textContent = text;
  brand.classList.toggle("is-revealed", Boolean(revealed));
}

function unlockGameTitle() {
  titleRevealed = true;
  document.title = GAME_CONFIG.branding.gameTitle + " \u2014 Game Show";
  setTopBrandText(GAME_CONFIG.branding.gameTitle, true);

  const rulesEyebrow = document.getElementById("rules-eyebrow");
  if (rulesEyebrow) {
    rulesEyebrow.textContent = GAME_CONFIG.branding.gameTitle + " \u2014 IL REGOLAMENTO";
  }
}

function renderRulesList() {
  const ul = document.getElementById("rules-list");
  if (!ul) return;
  ul.innerHTML = RULES_ITEMS.map((item) => "<li>" + item + "</li>").join("");
}

function renderExampleStep() {
  const step = EXAMPLE_CONFIG.steps[exampleStepIndex] || EXAMPLE_CONFIG.steps[0];
  const titleEl = document.getElementById("example-title");
  const playersBar = document.getElementById("example-players-bar");
  const passageEl = document.getElementById("example-passage");
  const eventCard = document.getElementById("example-event-card");
  const finalBanner = document.getElementById("example-final-banner");

  if (titleEl) titleEl.textContent = EXAMPLE_CONFIG.title + " \u2014 " + step.label;

  if (playersBar) {
    playersBar.innerHTML = EXAMPLE_CONFIG.players
      .map((name) => {
        const pts = step.scores[name] ?? 0;
        const sign = pts > 0 ? "+" + pts : String(pts);
        const cls = pts > 0 ? "is-positive" : pts < 0 ? "is-negative" : "";
        return (
          '<div class="ex-player-pill">' +
            "<span>" + name + "</span>" +
            '<span class="ex-player-score ' + cls + '">' + sign + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  if (passageEl) {
    let htmlText = EXAMPLE_CONFIG.baseText;
    Object.entries(step.slots).forEach(([key, slot]) => {
      let replacement = slot.text;
      if (slot.state === "wrong") {
        replacement = '<span class="ex-tag-wrong">' + slot.text + "</span>";
      } else if (slot.state === "fixed") {
        replacement = '<span class="ex-tag-fixed">' + slot.text + "</span>";
      }
      htmlText = htmlText.replace("{{" + key + "}}", replacement);
    });
    passageEl.innerHTML = htmlText;
  }

  if (eventCard) {
    eventCard.textContent = step.note;
  }

  if (finalBanner) {
    const resolvedIcon = resolveMediaUrl(GAME_CONFIG.branding.logoImageUrl);
    const iconHtml = resolvedIcon
      ? '<img src="' + resolvedIcon + '" alt="Mascotte" class="example-final-icon" />'
      : "";
    finalBanner.innerHTML =
      iconHtml +
      "<span>" + EXAMPLE_CONFIG.finalBannerText + "</span>";
    finalBanner.classList.toggle("is-visible", Boolean(step.showFinalBanner));
  }
}

function nextExampleStep() {
  if (exampleStepIndex < EXAMPLE_CONFIG.steps.length - 1) {
    exampleStepIndex += 1;
    renderExampleStep();
  }
}

function prevExampleStep() {
  if (exampleStepIndex > 0) {
    exampleStepIndex -= 1;
    renderExampleStep();
  }
}

function resetExampleSteps() {
  exampleStepIndex = 0;
  renderExampleStep();
}

function removeMusicBadgeIfPresent() {
  const badge = document.getElementById("game-music-status");
  if (badge) {
    badge.remove();
  }
}

const LEVEL_CROSSFADE_MS = 2000;
const _audioFadeTimers = new WeakMap();

function _clearAudioFade(audioEl) {
  if (!audioEl) return;
  const tid = _audioFadeTimers.get(audioEl);
  if (tid) {
    clearInterval(tid);
    _audioFadeTimers.delete(audioEl);
  }
}

function _fadeAudioVolume(audioEl, targetVol, durationMs, { pauseAtEnd = false, resetTimeAtEnd = false } = {}) {
  if (!audioEl) return Promise.resolve();
  _clearAudioFade(audioEl);

  const clampedTarget = Math.max(0, Math.min(1, targetVol));
  const startVol = Number.isFinite(audioEl.volume) ? audioEl.volume : 1;

  if (!durationMs || durationMs <= 0 || Math.abs(startVol - clampedTarget) < 0.01) {
    try {
      audioEl.volume = clampedTarget;
      if (pauseAtEnd) audioEl.pause();
      if (resetTimeAtEnd) audioEl.currentTime = 0;
    } catch (e) {}
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const steps = Math.max(10, Math.round(durationMs / 40));
    const intervalMs = durationMs / steps;
    let step = 0;

    const tid = setInterval(() => {
      step += 1;
      const t = Math.min(1, step / steps);
      // Smooth ease-in-out curve
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const nextVol = startVol + (clampedTarget - startVol) * eased;

      try {
        audioEl.volume = Math.max(0, Math.min(1, nextVol));
      } catch (e) {}

      if (step >= steps) {
        _clearAudioFade(audioEl);
        try {
          audioEl.volume = clampedTarget;
          if (pauseAtEnd) audioEl.pause();
          if (resetTimeAtEnd) audioEl.currentTime = 0;
        } catch (e) {}
        resolve();
      }
    }, intervalMs);

    _audioFadeTimers.set(audioEl, tid);
  });
}

function _startAudioAtZeroAndFadeIn(audioEl, src, durationMs = LEVEL_CROSSFADE_MS) {
  if (!audioEl || !src) return;
  _clearAudioFade(audioEl);
  try {
    if (audioEl.src !== src) {
      audioEl.src = src;
    }
    audioEl.loop = true;
    audioEl.volume = 0;
    const p = audioEl.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {});
    }
  } catch (e) {}
  _fadeAudioVolume(audioEl, 1, durationMs, { pauseAtEnd: false, resetTimeAtEnd: false });
}

function ensureGameLoopMusic(fadeMs = LEVEL_CROSSFADE_MS) {
  removeMusicBadgeIfPresent();
  const src = resolveMediaUrl(GAME_CONFIG.audio.gameLoopSrc);
  if (!src) return;

  if (!gameLoopAudio) {
    gameLoopAudio = new Audio(src);
    gameLoopAudio.loop = true;
    gameLoopAudio.volume = 0;
  }

  const isAlreadyPlayingSame = !gameLoopAudio.paused && gameLoopAudio.src === src;
  if (isAlreadyPlayingSame) {
    _fadeAudioVolume(gameLoopAudio, 1, Math.min(fadeMs, 800));
    return;
  }

  _startAudioAtZeroAndFadeIn(gameLoopAudio, src, fadeMs);
}

let levelLoopAudio = null;

function resolveLevelBackgroundSrc(levelObj) {
  const audioCfg = (GAME_CONFIG && GAME_CONFIG.audio) || {};
  const byId = audioCfg.levelMusicById || {};
  const byCat = audioCfg.levelMusicByCategory || {};
  if (levelObj) {
    const compositeKey = levelObj.catId + "_" + levelObj.pts;
    if (byId[compositeKey]) return resolveMediaUrl(byId[compositeKey]);
    if (byId[levelObj.pts]) return resolveMediaUrl(byId[levelObj.pts]);
    if (byCat[levelObj.catId]) return resolveMediaUrl(byCat[levelObj.catId]);
  }
  return "";
}

function stopLevelLoopMusic(fadeMs = 0) {
  if (!levelLoopAudio) return;
  if (fadeMs > 0 && !levelLoopAudio.paused) {
    _fadeAudioVolume(levelLoopAudio, 0, fadeMs, { pauseAtEnd: true, resetTimeAtEnd: false });
  } else {
    _clearAudioFade(levelLoopAudio);
    try {
      levelLoopAudio.pause();
      levelLoopAudio.volume = 0;
    } catch (e) {}
  }
}

function ensureLevelLoopMusic(levelObj, fadeMs = LEVEL_CROSSFADE_MS) {
  const levelSrc = resolveLevelBackgroundSrc(levelObj);
  const boardSrc = resolveMediaUrl((GAME_CONFIG && GAME_CONFIG.audio && GAME_CONFIG.audio.gameLoopSrc) || "");

  if (levelSrc && levelSrc !== boardSrc) {
    const sameTrackAlreadyPlaying =
      levelLoopAudio && !levelLoopAudio.paused && levelLoopAudio.src === levelSrc;

    if (gameLoopAudio && !gameLoopAudio.paused) {
      _fadeAudioVolume(gameLoopAudio, 0, fadeMs, { pauseAtEnd: true, resetTimeAtEnd: false });
    }

    if (!levelLoopAudio) {
      levelLoopAudio = new Audio(levelSrc);
      levelLoopAudio.loop = true;
      levelLoopAudio.volume = 0;
    }

    if (sameTrackAlreadyPlaying) {
      _fadeAudioVolume(levelLoopAudio, 1, Math.min(fadeMs, 800));
      return;
    }

    _startAudioAtZeroAndFadeIn(levelLoopAudio, levelSrc, fadeMs);
  } else {
    stopLevelLoopMusic(fadeMs);
    ensureGameLoopMusic(fadeMs);
  }
}

function stopGameLoopMusic(fadeMs = 0) {
  removeMusicBadgeIfPresent();
  if (!gameLoopAudio) return;
  if (fadeMs > 0 && !gameLoopAudio.paused) {
    _fadeAudioVolume(gameLoopAudio, 0, fadeMs, { pauseAtEnd: true, resetTimeAtEnd: false });
  } else {
    _clearAudioFade(gameLoopAudio);
    try {
      gameLoopAudio.pause();
      gameLoopAudio.volume = 0;
    } catch (e) {}
  }
}

function cellKey(catId, pts) {
  return catId + "_" + pts;
}


const CATEGORY_THEME_CLASSES = {
  mare: "cat-theme-frutiger-aqua",
  cucine: "cat-theme-trattoria",
  film: "cat-theme-romantic-plush",
  music: "cat-theme-romantic-pop",
  giochi: "cat-theme-tabellone",
  gambling: "cat-theme-casino"
};

function getCategoryThemeClass(catId) {
  return CATEGORY_THEME_CLASSES[catId] || "";
}

function applyLevelCategoryTheme(catId) {
  const allThemes = Object.values(CATEGORY_THEME_CLASSES);
  const targets = [
    document.getElementById("screen-level"),
    document.getElementById("level-text-box"),
    document.getElementById("level-quick-points")
  ].filter(Boolean);

  const activeTheme = getCategoryThemeClass(catId);
  targets.forEach((el) => {
    allThemes.forEach((cls) => el.classList.remove(cls));
    if (activeTheme) {
      el.classList.add(activeTheme);
    }
  });
}

function renderBoard() {
  removeMusicBadgeIfPresent();
  const grid = document.getElementById("board-grid");
  if (!grid) return;

  const pointValues = [200, 300, 400, 500];
  grid.innerHTML = BOARD_CATEGORIES.map((cat) => {
    const buttonsHtml = pointValues
      .map((pts) => {
        const key = cellKey(cat.id, pts);
        const playedClass = playedCells[key] ? " is-played" : "";
        return (
          '<button type="button" class="board-cell-btn' + playedClass + '" ' +
            'onclick="openLevel(\'' + cat.id + "', " + pts + ')">' +
            pts +
          "</button>"
        );
      })
      .join("");

    const themeClass = getCategoryThemeClass(cat.id);
    const colClasses = themeClass ? "board-col " + themeClass : "board-col";

    return (
      '<div class="' + colClasses + '">' +
        '<div class="board-col-header">' + cat.label + "</div>" +
        buttonsHtml +
      "</div>"
    );
  }).join("");
}

function openLevel(catId, pts) {
  const cat = BOARD_CATEGORIES.find((c) => c.id === catId);
  if (!cat || !cat.levels[pts]) return;

  if (catId === "gambling") {
    openGamblingSetupModal(catId, pts);
    return;
  }

  launchLevelScreen(catId, pts, null);
}

function launchLevelScreen(catId, pts, gamblingSession = null) {
  const cat = BOARD_CATEGORIES.find((c) => c.id === catId);
  if (!cat || !cat.levels[pts]) return;

  activeLevel = { catId, pts, gambling: gamblingSession };
  showLevelCorrection = false;
  playedCells[cellKey(catId, pts)] = true;
  applyLevelCategoryTheme(catId);
  renderBoard();
  renderLevelView();
  goToScreen("screen-level");
}

function renderLevelView() {
  if (!activeLevel) return;
  const cat = BOARD_CATEGORIES.find((c) => c.id === activeLevel.catId);
  const lvl = cat?.levels[activeLevel.pts];
  if (!cat || !lvl) return;
  applyLevelCategoryTheme(activeLevel.catId);

  const eyebrow = document.getElementById("level-eyebrow");
  const title = document.getElementById("level-title");
  const modeBanner = document.getElementById("level-mode-banner");
  const textBox = document.getElementById("level-text-box");
  const toggleBtn = document.getElementById("toggle-correction-btn");
  const playedBtn = document.getElementById("toggle-played-btn");
  const quickPts = document.getElementById("level-quick-points");

  const gSession = activeLevel.catId === "gambling"
    ? (activeLevel.gambling || getActiveGamblingSession(activeLevel.catId, activeLevel.pts))
    : null;
  const stakeVal = gSession ? gSession.stake : activeLevel.pts;

  if (eyebrow) {
    if (gSession) {
      const callerName = GAME_CONFIG.teams[gSession.caller]?.label || gSession.caller;
      eyebrow.textContent = "POSTA " + stakeVal + " PT (BASE " + activeLevel.pts + ") · CALLER: " + callerName;
    } else {
      eyebrow.textContent = activeLevel.pts + " PUNTI";
    }
  }
  if (title) title.textContent = cat.label;

  if (modeBanner) {
    if (showLevelCorrection) {
      modeBanner.textContent = "ERRORI EVIDENZIATI \u2014 " + cat.label + " (" + stakeVal + " PUNTI IN BALLO)";
      modeBanner.classList.add("is-correction");
    } else if (gSession) {
      modeBanner.textContent = "TAVOLO GAMBLING: POSTA " + stakeVal + " PT · SOLO CHI PARTECIPA PU\u00d2 PRENOTARSI";
      modeBanner.classList.remove("is-correction");
    } else {
      modeBanner.textContent = "TESTO DA LEGGERE (3 ERRORI NASCOSTI)";
      modeBanner.classList.remove("is-correction");
    }
  }

  if (textBox) {
    textBox.innerHTML = showLevelCorrection ? lvl.correction : lvl.prompt;
  }

  if (toggleBtn) {
    toggleBtn.textContent = showLevelCorrection ? "Mostra Testo" : "Mostra Errori";
  }

  if (playedBtn) {
    const isPlayed = Boolean(playedCells[cellKey(activeLevel.catId, activeLevel.pts)]);
    playedBtn.textContent = isPlayed ? "Giocato" : "Segna come giocato";
  }

  if (quickPts) {
    const v = stakeVal;
    quickPts.classList.add("level-question-scoreboard");
    quickPts.classList.toggle("has-gambling-session", Boolean(gSession));
    quickPts.innerHTML = ["yellow", "green", "blue", "pink"]
      .map((teamKey) => {
        const teamLabel = GAME_CONFIG.teams[teamKey].label;
        const shortLabel = teamLabel.replace(/^squadra\s+/i, "").trim() || teamLabel;
        const isInTable = !gSession || Boolean(gSession.participants[teamKey]);
        const isCaller = Boolean(gSession && gSession.caller === teamKey);

        if (gSession && !isInTable) {
          return (
            '<div class="quick-pt-card team-' + teamKey + ' is-gambling-muted" title="' + teamLabel + ' — Muto / Fuori">' +
              '<span class="quick-pt-team"><span class="tabellone-pawn" aria-hidden="true"></span><span class="quick-pt-label">' + shortLabel + ' <em class="gambling-badge-muted">MUTO</em></span></span>' +
              '<div class="quick-pt-btns">' +
                '<button type="button" class="minus-btn gambling-mute-penalty-btn" onclick="applyGamblingMutePenalty(\'' + teamKey + '\')" title="Applica penalita -' + v + ' per silenzio">- ' + v + " MUTO</button>" +
              "</div>" +
            "</div>"
          );
        }

        const callerTag = isCaller ? ' <span class="gambling-badge-caller">CALLER</span>' : "";
        return (
          '<div class="quick-pt-card team-' + teamKey + (isCaller ? " is-gambling-caller" : "") + '">' +
            '<span class="quick-pt-team" title="' + teamLabel + '"><span class="tabellone-pawn" aria-hidden="true"></span><span class="quick-pt-label">' + shortLabel + callerTag + "</span></span>" +
            '<div class="quick-pt-btns">' +
              '<button type="button" class="plus-btn" onclick="adjustScore(\'' + teamKey + "', " + v + ')">+ ' + v + "</button>" +
              '<button type="button" class="minus-btn" onclick="adjustScore(\'' + teamKey + "', -" + v + ')">- ' + v + "</button>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }
}

function toggleLevelCorrection() {
  showLevelCorrection = !showLevelCorrection;
  renderLevelView();
}

function toggleCurrentLevelPlayed() {
  if (!activeLevel) return;
  const k = cellKey(activeLevel.catId, activeLevel.pts);
  playedCells[k] = !playedCells[k];
  renderBoard();
  renderLevelView();
}

function applyConfigToDom() {
  setTopBrandText(GAME_CONFIG.branding.preRevealLabel, false);

  const finalTitle = document.getElementById("final-game-title");
  if (finalTitle) finalTitle.textContent = GAME_CONFIG.branding.gameTitle;

  const logoImg = document.getElementById("game-logo-img");
  const resolvedLogo = resolveMediaUrl(GAME_CONFIG.branding.logoImageUrl);
  if (logoImg) {
    if (resolvedLogo) {
      logoImg.src = resolvedLogo;
      logoImg.style.display = "block";
    } else {
      logoImg.removeAttribute("src");
      logoImg.style.display = "none";
    }
  }

  ["yellow", "green", "blue", "pink"].forEach((key) => {
    const t = GAME_CONFIG.teams[key];
    const hudName = document.getElementById("hud-name-" + key);
    const inputEl = document.getElementById("input-team-" + key);
    if (hudName) hudName.textContent = t.label;
    if (inputEl) {
      inputEl.placeholder = t.defaultLabel;
      inputEl.disabled = teamNamesLocked;
    }
  });

  const qrImg = document.getElementById("buzzer-qr-img");
  const qrCap = document.getElementById("buzzer-qr-caption");
  const resolvedQr = resolveMediaUrl(GAME_CONFIG.buzzer.qrImageUrl);
  if (qrImg) {
    if (resolvedQr) {
      qrImg.src = resolvedQr;
      qrImg.style.display = "block";
    } else if (GAME_CONFIG.buzzer.joinUrl) {
      const encoded = encodeURIComponent(GAME_CONFIG.buzzer.joinUrl);
      qrImg.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encoded;
      qrImg.style.display = "block";
    } else {
      qrImg.removeAttribute("src");
      qrImg.style.display = "none";
    }
  }
  if (qrCap) qrCap.textContent = GAME_CONFIG.buzzer.caption;

  const musicPlayer = document.getElementById("music-round-player");
  const resolvedMusic = resolveMediaUrl(GAME_CONFIG.audio.musicRoundSrc);
  if (musicPlayer && resolvedMusic) {
    musicPlayer.src = resolvedMusic;
  }
}

function updateTeamNameInput(teamKey, rawValue) {
  if (teamNamesLocked) return;
  const t = GAME_CONFIG.teams[teamKey];
  if (!t) return;
  const cleaned = String(rawValue || "").trim();
  t.label = cleaned || t.defaultLabel;
  const hudName = document.getElementById("hud-name-" + teamKey);
  if (hudName) hudName.textContent = t.label;
  if (activeLevel) renderLevelView();
}

function lockTeamNames() {
  if (teamNamesLocked) return;
  teamNamesLocked = true;
  ["yellow", "green", "blue", "pink"].forEach((key) => {
    const inputEl = document.getElementById("input-team-" + key);
    if (inputEl) {
      updateTeamNameInput(key, inputEl.value);
      inputEl.disabled = true;
    }
  });
}

function startGameFromLobby() {
  lockTeamNames();
  goToScreen("screen-music");
}

function applyLevelScore(teamKey, delta) {
  adjustScore(teamKey, delta);
  if (activeLevel) {
    renderLevelView();
  }
}

function adjustScore(team, delta) {
  scores[team] += delta;
  const el = document.getElementById("score-" + team);
  if (el) {
    el.textContent = scores[team];
    el.classList.remove("is-bumping");
    void el.offsetWidth;
    el.classList.add("is-bumping");
    setTimeout(() => el.classList.remove("is-bumping"), 240);
  }
}

function clearIntroTimersAndRaf() {
  introTimers.forEach((id) => clearTimeout(id));
  introTimers = [];
  if (introRafId !== null) {
    cancelAnimationFrame(introRafId);
    introRafId = null;
  }
}

function stopAllAudio() {
  stopLevelLoopMusic(0);
  stopGameLoopMusic(0);
  const musicPlayer = document.getElementById("music-round-player");
  if (musicPlayer) {
    try {
      musicPlayer.pause();
      musicPlayer.currentTime = 0;
    } catch (e) {}
  }

  clearIntroTimersAndRaf();
  introRunning = false;
  introFinished = false;

  if (introAudio) {
    try {
      introAudio.pause();
      introAudio.currentTime = 0;
      introAudio.volume = 1;
    } catch (e) {}
    introAudio = null;
  }
}

function goToScreen(screenId) {
  if (screenId !== "screen-lobby") {
    lockTeamNames();
  }
  stopAllAudio();

  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("is-active"));
  const target = document.getElementById(screenId);
  if (target) target.classList.add("is-active");

  if (screenId === "screen-board") {
    stopLevelLoopMusic(LEVEL_CROSSFADE_MS);
    ensureGameLoopMusic(LEVEL_CROSSFADE_MS);
  } else if (screenId === "screen-level") {
    ensureLevelLoopMusic(activeLevel, LEVEL_CROSSFADE_MS);
  } else {
    stopLevelLoopMusic(250);
    stopGameLoopMusic(250);
  }

  if (screenId === "screen-lobby") {
    resetMusicHook();
    titleRevealed = false;
    setTopBrandText(GAME_CONFIG.branding.preRevealLabel, false);
  }

  if (screenId === "screen-music") {
    const musicPlayer = document.getElementById("music-round-player");
    const resolvedMusic = resolveMediaUrl(GAME_CONFIG.audio.musicRoundSrc);
    if (musicPlayer && resolvedMusic && musicPlayer.src !== resolvedMusic) {
      musicPlayer.src = resolvedMusic;
    }
    if (musicPlayer) {
      musicPlayer.pause();
      musicPlayer.currentTime = 0;
    }
    resetMusicHook();
  }

  if (screenId === "screen-intro") {
    resetMusicHook();
    startIntroSequence();
  }

  if (screenId === "screen-rules") {
    resetMusicHook();
    unlockGameTitle();
  }

  if (screenId === "screen-example") {
    resetMusicHook();
    unlockGameTitle();
    resetExampleSteps();
  }

  if (screenId === "screen-board") {
    resetMusicHook();
    unlockGameTitle();
    renderBoard();
  }

  if (screenId === "screen-level") {
    resetMusicHook();
    unlockGameTitle();
    renderLevelView();
  }

}

const MUSIC_CARD_THEME_BY_ID = {
  1: "cat-theme-tabellone",
  2: "cat-theme-romantic-pop",
  3: "cat-theme-trattoria",
  4: "cat-theme-frutiger-aqua",
  5: "cat-theme-romantic-plush",
  6: "cat-theme-casino"
};

function getMusicCardThemeClass(item) {
  if (!item) return "";
  const catUpper = String(item.category || "").toUpperCase();
  if (catUpper.includes("GIOCHI")) return "cat-theme-tabellone";
  if (catUpper.includes("WHITE GIRL") || catUpper.includes("MUSIC")) return "cat-theme-romantic-pop";
  if (catUpper.includes("CUCINE")) return "cat-theme-trattoria";
  if (catUpper.includes("MARE")) return "cat-theme-frutiger-aqua";
  if (catUpper.includes("FILM")) return "cat-theme-romantic-plush";
  if (catUpper.includes("GAMBLING")) return "cat-theme-casino";
  if (MUSIC_CARD_THEME_BY_ID[item.id]) return MUSIC_CARD_THEME_BY_ID[item.id];
  return "";
}

function updateCard(item) {
  const stage = cardStages[item.id];
  const card = document.getElementById("mcard-" + item.id);
  const body = document.getElementById("mbody-" + item.id);
  if (!card || !body) return;

  const allThemes = Array.from(new Set([
    ...Object.values(CATEGORY_THEME_CLASSES || {}),
    ...Object.values(MUSIC_CARD_THEME_BY_ID)
  ])).filter(Boolean);
  card.classList.remove(...allThemes);

  card.setAttribute("data-stage", stage);
  if (stage === 0) {
    body.innerHTML = '<div class="song-reveal">Categoria #' + item.id + "</div>";
  } else if (stage === 1) {
    body.innerHTML =
      '<div class="song-reveal">' + item.song + "</div>" +
      '<div class="category-reveal" style="opacity:0.35;font-size:1rem;">Categoria nascosta...</div>';
  } else {
    const themeClass = getMusicCardThemeClass(item);
    if (themeClass) card.classList.add(themeClass);
    body.innerHTML =
      '<div class="song-reveal">' + item.song + "</div>" +
      '<div class="category-reveal">' + item.category + "</div>";
  }

  if (item.id === 6) {
    if (stage === 2) {
      showMusicHook();
    } else {
      resetMusicHook();
    }
  }
}

function renderMusicCards() {
  const grid = document.getElementById("music-grid");
  if (!grid) return;
  grid.innerHTML = "";

  musicCategories.forEach((item) => {
    const div = document.createElement("div");
    div.className = "music-card";
    div.id = "mcard-" + item.id;
    div.setAttribute("data-stage", "0");
    div.innerHTML =
      '<div class="card-num">CATEGORIA 0' + item.id + "</div>" +
      '<div id="mbody-' + item.id + '"></div>';
    div.addEventListener("click", () => {
      cardStages[item.id] = (cardStages[item.id] + 1) % 3;
      updateCard(item);
    });
    grid.appendChild(div);
    updateCard(item);
  });
}

function ensureIntroLayoutStructure() {
  const scene1 = document.querySelector('#screen-intro .scene[data-scene="1"]');
  if (!scene1) return;

  scene1.classList.add("center-scene");

  let topZone = scene1.querySelector(".intro-zone-top");
  let midZone = scene1.querySelector(".intro-zone-center");
  let botZone = scene1.querySelector(".intro-zone-bottom");

  const formatBanner = scene1.querySelector(".format-banner");
  const titleReveal = scene1.querySelector(".title-reveal");
  const hostBanner = scene1.querySelector(".host-banner");

  if (!topZone || !midZone || !botZone) {
    topZone = document.createElement("div");
    topZone.className = "intro-zone-top";

    midZone = document.createElement("div");
    midZone.className = "intro-zone-center";

    botZone = document.createElement("div");
    botZone.className = "intro-zone-bottom";

    scene1.innerHTML = "";
    if (formatBanner) topZone.appendChild(formatBanner);
    if (titleReveal) midZone.appendChild(titleReveal);
    if (hostBanner) botZone.appendChild(hostBanner);

    scene1.appendChild(topZone);
    scene1.appendChild(midZone);
    scene1.appendChild(botZone);
  }

  if (formatBanner) {
    formatBanner.textContent = GAME_CONFIG.credits.formatText;
    formatBanner.style.transition =
      "opacity 0.5s ease, transform 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
  }

  if (titleReveal) {
    titleReveal.style.transition =
      "opacity 0.5s ease, transform 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    const titleEl = titleReveal.querySelector(".erm-title");
    if (titleEl) {
      titleEl.textContent = GAME_CONFIG.branding.gameTitle;
    }
    const logoImg = titleReveal.querySelector("#game-logo-img");
    if (logoImg) {
      logoImg.style.width = "min(20rem, 46vw)";
      logoImg.style.maxHeight = "18rem";
      logoImg.style.background = "transparent";
      logoImg.style.border = "none";
      logoImg.style.boxShadow = "none";
      logoImg.style.borderRadius = "0";
    }
  }

  if (hostBanner) {
    hostBanner.style.transition =
      "opacity 0.5s ease, transform 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    hostBanner.innerHTML =
      GAME_CONFIG.credits.hostPrefix +
      ' <span id="host-adj" class="adj-friendly">' +
      GAME_CONFIG.credits.hostFriendlyWord +
      "</span> " +
      GAME_CONFIG.credits.hostSuffix;
  }

  const cinemaBox = document.querySelector("#screen-intro .cinema-box");
  if (cinemaBox) {
    cinemaBox.style.transition =
      "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), filter 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)";
  }
}

function setIntroStepVisibility(el, visible) {
  if (!el) return;
  if (visible) {
    el.style.opacity = "1";
    el.style.transform = "translateY(0) scale(1)";
    el.classList.add("is-visible");
  } else {
    el.style.opacity = "0";
    el.style.transform = "translateY(14px) scale(0.97)";
    el.classList.remove("is-visible");
  }
}

function setIntroHostFriendly() {
  const adj = document.getElementById("host-adj");
  if (!adj) return;
  adj.textContent = GAME_CONFIG.credits.hostFriendlyWord;
  adj.classList.remove("adj-evil");
  adj.classList.add("adj-friendly");
}

function setIntroHostEvil() {
  const adj = document.getElementById("host-adj");
  if (!adj) return;
  adj.textContent = GAME_CONFIG.credits.hostEvilWord;
  adj.classList.remove("adj-friendly");
  adj.classList.add("adj-evil");
}

function resetIntroVisuals() {
  ensureIntroLayoutStructure();
  titleRevealed = false;
  setTopBrandText(GAME_CONFIG.branding.preRevealLabel, false);

  const cinemaBox = document.querySelector("#screen-intro .cinema-box");
  if (cinemaBox) {
    cinemaBox.style.opacity = "1";
    cinemaBox.style.filter = "blur(0px)";
    cinemaBox.style.transform = "scale(1)";
  }

  document.querySelectorAll("#screen-intro .scene").forEach((sc) => {
    sc.classList.toggle("is-active", Number(sc.dataset.scene) === 1);
  });

  setIntroStepVisibility(document.querySelector("#screen-intro .format-banner"), false);
  setIntroStepVisibility(document.querySelector("#screen-intro .title-reveal"), false);
  setIntroStepVisibility(document.querySelector("#screen-intro .host-banner"), false);
  setIntroHostFriendly();
}

function showScene(num) {
  manualScene = Number(num) || 1;
  document.querySelectorAll("#screen-intro .scene").forEach((sc) => {
    sc.classList.toggle("is-active", Number(sc.dataset.scene) === 1);
  });
}

function triggerEvilAndTitle() {
  setIntroStepVisibility(document.querySelector("#screen-intro .format-banner"), true);
  setIntroStepVisibility(document.querySelector("#screen-intro .host-banner"), true);
  setIntroStepVisibility(document.querySelector("#screen-intro .title-reveal"), true);
  setIntroHostEvil();
  document.getElementById("main-game-title")?.classList.add("is-visible");
  if (!titleRevealed) {
    unlockGameTitle();
  }
}

function updateIntroAudioFade(elapsedSec, totalSec) {
  if (!introAudio) return;
  const fadeSec = GAME_CONFIG.timelineSec.fadeOutDuration || 3.0;
  const fadeStartSec = Math.max(0, totalSec - fadeSec);
  let ratio = 1;
  if (elapsedSec > fadeStartSec) {
    ratio = Math.min(1, Math.max(0, (totalSec - elapsedSec) / fadeSec));
  }
  try {
    introAudio.volume = ratio * ratio;
  } catch (e) {}
}

function finishIntroSequence() {
  if (introFinished) return;
  introFinished = true;
  introRunning = false;
  clearIntroTimersAndRaf();

  const totalSec = GAME_CONFIG.timelineSec.totalDuration;
  const clock = document.getElementById("intro-clock");
  if (clock) {
    clock.textContent = formatClock(totalSec) + " / " + formatClock(totalSec);
  }

  const cinemaBox = document.querySelector("#screen-intro .cinema-box");
  if (cinemaBox) {
    cinemaBox.style.opacity = "0";
    cinemaBox.style.filter = "blur(6px)";
    cinemaBox.style.transform = "scale(0.98)";
  }

  if (introAudio) {
    try {
      introAudio.pause();
      introAudio.currentTime = 0;
      introAudio.volume = 1;
    } catch (e) {}
    introAudio = null;
  }

  introTimers.push(setTimeout(() => {
    if (document.getElementById("screen-intro")?.classList.contains("is-active")) {
      goToScreen("screen-rules");
    }
  }, 550));
}

function applyTimelineAtSecond(sec) {
  const t = GAME_CONFIG.timelineSec;
  const totalSec = t.totalDuration;
  const clampedSec = Math.min(sec, totalSec);

  const clock = document.getElementById("intro-clock");
  if (clock) {
    clock.textContent = formatClock(clampedSec) + " / " + formatClock(totalSec);
  }

  showScene(1);

  setIntroStepVisibility(
    document.querySelector("#screen-intro .format-banner"),
    clampedSec >= t.formatBanner
  );
  setIntroStepVisibility(
    document.querySelector("#screen-intro .host-banner"),
    clampedSec >= t.hostFriendly
  );
  setIntroStepVisibility(
    document.querySelector("#screen-intro .title-reveal"),
    clampedSec >= t.heroAndTitle
  );

  if (clampedSec >= t.heroAndTitle) {
    document.getElementById("main-game-title")?.classList.add("is-visible");
  } else {
    document.getElementById("main-game-title")?.classList.remove("is-visible");
  }

  if (clampedSec >= t.evilSwitchAndTitle) {
    setIntroHostEvil();
    if (!titleRevealed) {
      unlockGameTitle();
    }
  } else {
    setIntroHostFriendly();
  }

  updateIntroAudioFade(clampedSec, totalSec);

  if (sec >= totalSec && introRunning) {
    finishIntroSequence();
  }
}

function startIntroSequence() {
  stopAllAudio();
  resetIntroVisuals();
  showScene(1);

  const t = GAME_CONFIG.timelineSec;
  const notice = document.getElementById("intro-notice");
  const syncStatus = document.getElementById("sync-status");
  const resolvedIntro = resolveMediaUrl(GAME_CONFIG.audio.introSrc);

  introRunning = true;
  introFinished = false;
  introStartTs = performance.now();

  if (resolvedIntro) {
    introAudio = new Audio();
    introAudio.preload = "auto";
    introAudio.volume = 1;
    introAudio.src = resolvedIntro;
    introAudio.load();
    introAudio.play().catch(() => {});
    if (syncStatus) syncStatus.textContent = "Sincronizzato all'audio";
    if (notice) notice.textContent = "";
  } else {
    if (syncStatus) syncStatus.textContent = "Timer 40s attivo";
    if (notice) notice.textContent = "";
  }

  applyTimelineAtSecond(0);

  function stepFrame(now) {
    if (!introRunning || introFinished) return;

    let elapsedSec = (now - introStartTs) / 1000;
    if (introAudio && !introAudio.paused && introAudio.currentTime > 0) {
      if (introAudio.currentTime <= t.totalDuration + 1) {
        elapsedSec = introAudio.currentTime;
      }
    }

    applyTimelineAtSecond(elapsedSec);
    if (!introFinished) {
      introRafId = requestAnimationFrame(stepFrame);
    }
  }

  introRafId = requestAnimationFrame(stepFrame);
}

function nextIntroScene() {
  triggerEvilAndTitle();
}

function prevIntroScene() {
  resetIntroVisuals();
}

function restartIntroScene() {
  stopAllAudio();
  startIntroSequence();
}


(function installAudioUnlockOnce() {
  function unlockActiveScreenAudio() {
    const activeSec = document.querySelector(".screen.is-active");
    if (!activeSec) return;
    if (activeSec.id === "screen-board") {
      ensureGameLoopMusic();
    } else if (activeSec.id === "screen-level") {
      ensureLevelLoopMusic(activeLevel);
    } else if (activeSec.id === "screen-intro" && introAudio && introAudio.paused && introRunning) {
      introAudio.play().catch(() => {});
    }
  }
  ["pointerdown", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockActiveScreenAudio, { passive: true });
  });
})();

applyConfigToDom();
renderMusicCards();
renderRulesList();
renderExampleStep();
renderBoard();


// =========================================================================
// 3. ADATTAMENTO AUTOMATICO DEI TESTI (per la TV)
//    Ogni testo lungo prende la dimensione piu' grande possibile che entra
//    nello spazio disponibile. Per avere testi piu' grandi/piccoli in assoluto
//    cambia FIT_MAX_VW (limite massimo) e FIT_MIN_PX (limite minimo).
// =========================================================================
(function () {
  const FIT_MAX_VW = 3.2;
  const FIT_MIN_PX = 18;

  const FIT_TARGETS = [
    ["level-text-box", "level-text-box"],
    ["example-passage", "example-passage"],
    ["rules-list", null]
  ];

  function fitOne(textEl, boxEl) {
    if (!textEl || !boxEl || boxEl.offsetParent === null) return;
    let lo = FIT_MIN_PX;
    let hi = Math.max(FIT_MIN_PX, (window.innerWidth * FIT_MAX_VW) / 100);
    for (let i = 0; i < 9; i++) {
      const mid = (lo + hi) / 2;
      textEl.style.fontSize = mid + "px";
      if (boxEl.scrollHeight <= boxEl.clientHeight + 1) lo = mid;
      else hi = mid;
    }
    textEl.style.fontSize = Math.floor(lo) + "px";
  }

  function fitAllTexts() {
    FIT_TARGETS.forEach(function (pair) {
      const textEl = document.getElementById(pair[0]);
      const boxEl = pair[1] ? document.getElementById(pair[1]) : (textEl ? textEl.closest(".rules-panel-full") : null);
      fitOne(textEl, boxEl);
    });
  }

  let fitQueued = false;
  function queueFit() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(function () {
      fitQueued = false;
      fitAllTexts();
    });
  }

  const stage = document.querySelector(".stage");
  if (stage && window.MutationObserver) {
    new MutationObserver(queueFit).observe(stage, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "style"]
    });
  }
  window.addEventListener("resize", queueFit);
  queueFit();
})();

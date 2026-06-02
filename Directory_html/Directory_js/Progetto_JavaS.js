//.js

const caselle = document.querySelectorAll(".tris div"); //vai in tutta la pagina web(document) e seleziona tutte le caselle(tris div)
let turno = true; //turno è vero, --> X

let arr = ["", "", "", "", "", "", "", "", ""]; //array 9 caselle
let giocoAttivo = true; //mi dice se il gioco è attivo o no

const schermataFine = document.getElementById("schermata-fine"); //id schermata di fine
const btnRiavvia = document.getElementById("btn-riavvia"); //id bottone di riavvio
const btnHome = document.getElementById("btn-home"); //id bottone home
const conturno = document.getElementById("contenitore-turno"); //id contenitore turno

const modalita = localStorage.getItem("modalita_Gioco"); //prendo gli elementi da modalita gioco

let contro_cpu = modalita === "cpu"; //controllo tipo e valore
let contro_player = modalita === "player"; //controllo tipo e valore
//mi da true o false dipende nelle variabili

// Funzione che controlla la vincita
function controllaVincitore(arr) {
  const caselleVincenti = [
    [0, 1, 2], //combinazioni orizzontali
    [3, 4, 5], //combinazioni orizzontali
    [6, 7, 8], //combinazioni orizzontali
    [0, 3, 6], //combinazioni verticali
    [1, 4, 7], //combinazioni verticali
    [2, 5, 8], //combinazioni verticali
    [0, 4, 8], //combinazioni diagonali
    [2, 4, 6], //combinazioni diagonali
  ];

  const elementoMessaggio = document.getElementById("messaggio"); //prendo id elemento h2

  // Ciclo che esamina una alla volta le 8 combinazioni vincenti
  for (let i = 0; i < caselleVincenti.length; i++) {
    const [a, b, c] = caselleVincenti[i]; //primi 3 indici

    if (
      arr[a] != "" &&
      arr[a] == arr[b] &&
      arr[b] == arr[c]
    ) //se a non è vuoto ed sono uguali a b e c
    {
      elementoMessaggio.innerText =
        "👑" + "VITTORIA giocatore " + arr[a] + "👑"; //faccio vedere vittoria
      elementoMessaggio.style.color = "green"; //in verde

      // Usiamo gli indici a, b, c per prendere i div corretti dalla lista 'caselle'
      caselle[a].classList.add(
        "casella-vincente",
      ); /*effetto illumina alla prima casella */
      caselle[b].classList.add(
        "casella-vincente",
      ); /*effetto illumina alla seconda casella */
      caselle[c].classList.add(
        "casella-vincente",
      ); /*effetto illumina alla terza casella */

      return true; //qualcuno ha vinto
    }
  }
  return false; //nessuno ha vinto
}

function controllaPareggio() {
  //funzione che controlla il pareggio
  giocoAttivo = false; //fermo il gioco
  document.getElementById("messaggio").innerText = "🏳️" + "PAREGGIO!" + "🏳️"; //faccio vedere messaggio
  document.getElementById("messaggio").style.color = "yellow"; //giallo
  schermataFine.classList.remove("nascosto"); //tolgo l'invisibilità
}

caselle.forEach(function (casella) {
  //per ogni casella
  casella.addEventListener("click", function () {
    //funzione che si attiva ogni volta che la casella specifica viene cliccata

    if (casella.innerText == "" && giocoAttivo) //se è vuota
    {
      let idCasella = casella.dataset.id; //prendo l'id dalla casella

      if (contro_player) {
        //se ha scelto di giocare contro il player

        if (turno) {
          casella.innerText = "X"; //metto X
          casella.style.color = "black"; //cambio colore
          arr[idCasella] = "X"; //metto X nella posizione nell'array
          turno = false; //tocca a O
          //nella visualizzazione del turno metto quello dopo
          conturno.innerText = "O";
        } else {
          casella.innerText = "O"; //metto O
          casella.style.color = "black"; //cambio colore
          arr[idCasella] = "O"; //metto O nella posizione nell'array
          turno = true; //tocca a X
          //nella visualizzazione del turno metto quello dopo
          conturno.innerText = "X";
        }

        // if per vedere se vince
        if (controllaVincitore(arr) == true) {
          giocoAttivo = false; //interrompo gioco
          schermataFine.classList.remove("nascosto"); //rendo visibile
        } else if (!arr.includes("")) {
          //controllo se l'array è riempito ma nessuno ha vinto
          controllaPareggio(); //se lo è, pareggio
        }
      } else {
        // se ha scelto di giocare contro la cpu
        if (turno) {
          casella.innerText = "X"; //metto X
          casella.style.color = "black"; //cambio colore
          arr[idCasella] = "X"; //metto X nella posizione nell'array
          //nella visualizzazione del turno metto quello dopo
          conturno.innerText = "O";

          // Controllo se il giocatore vince
          let giocoFinito = controllaVincitore(arr);

          if (giocoFinito) {
            //se vince
            giocoAttivo = false; //fermo gioco
            schermataFine.classList.remove("nascosto"); //rendo visibile
          }

          // Se l'array è pieno
          if (!arr.includes("") && !giocoFinito) {
            controllaPareggio(); //pareggio
            giocoFinito = true; //gioco finito
          }

          // Se non è finito il gioco
          if (!giocoFinito) {
            turno = false; // Blocchiamo il click del player, tocca alla cpu

            setTimeout(function () {
              //funzione per il ritardo per la cpu

              let caselleVuote = []; //creo array per trovare posizione vuote
              for (let i = 0; i < arr.length; i++) {
                //scorro l'array originale
                if (arr[i] === "") {
                  //se trovo posizioni libere
                  caselleVuote.push(i); //le metto nel mio array caselle vuote
                }
              }

              if (caselleVuote.length > 0) {
                //se è > 0, quinid ci sono mosse
                let idScelto = -1; //creo variabile temporanea

                // vincite caselle
                const combinazioni = [
                  [0, 1, 2],
                  [3, 4, 5],
                  [6, 7, 8], // Orizzontali
                  [0, 3, 6],
                  [1, 4, 7],
                  [2, 5, 8], // Verticali
                  [0, 4, 8],
                  [2, 4, 6], // Diagonali
                ];

                //vedo se cpu può vincere, siccome è sempre O metto O
                for (let i = 0; i < combinazioni.length; i++) {
                  //scorro la matrice di combinazioni
                  const [a, b, c] = combinazioni[i]; //estraggo i 3 indici
                  //controllo ogni caso
                  if (arr[a] === "O" && arr[b] === "O" && arr[c] === "")
                    //se a e b sono O, e c è vuoto
                    idScelto = c; //idScelto = casella vincente (c)
                  else if (arr[a] === "O" && arr[c] === "O" && arr[b] === "")
                    //se a e c sono O, e b è vuoto
                    idScelto = b; //idScelto = casella vincente (b)
                  else if (arr[b] === "O" && arr[c] === "O" && arr[a] === "")
                    //se b e c sono O, e a è vuoto
                    idScelto = a; //idScelto = casella vincente (a)

                  if (idScelto !== -1) break; //se è -1, valore inizialmente messo non può vincere, esco
                }

                //difende per non far vincere il giocatore
                if (idScelto === -1) {
                  //solo se è -1
                  for (let i = 0; i < combinazioni.length; i++) {
                    //percorre le combinazioni vincenti
                    const [a, b, c] = combinazioni[i]; //estraggo i 3 indici
                    if (arr[a] === "X" && arr[b] === "X" && arr[c] === "")
                      //se a e b sono X, e c è vuoto
                      idScelto = c; //idScelto = casella migliore per non fa vincere l'umano(c)
                    else if (arr[a] === "X" && arr[c] === "X" && arr[b] === "")
                      //se a e c sono X, e b è vuoto
                      idScelto = b; //idScelto = casella migliore per non fa vincere l'umano(b)
                    else if (arr[b] === "X" && arr[c] === "X" && arr[a] === "")
                      //se c e b sono X, e a è vuoto
                      idScelto = a; //idScelto = casella migliore per non fa vincere l'umano(a)

                    if (idScelto !== -1) break; //se è diverso per tipo e per numero da -1, esce
                  }
                }

                //se non ha combinazioni vincenti o combinazioni per difendere
                if (idScelto === -1) {
                  //se ha tipo e numero uguale

                  //assegno un numero di casella casuale
                  idScelto =
                    caselleVuote[ //genero n 0-1  * numero di caselle vuote, mathfloor arrotonda il numero decimale
                      Math.floor(Math.random() * caselleVuote.length)
                    ];
                }

                // Eseguiamo la mossa sulla casella scelta
                arr[idScelto] = "O"; //metto il 0 dentro l'array, non ancora testo
                conturno.innerText = "X"; //faccio vedere che tocca a X

                caselle.forEach(function (c) {
                  //per ogni casella
                  if (parseInt(c.dataset.id) === idScelto) {
                    //leggo data-id e lo trasformo in da stringa in intero e vedo se è uguale alla mossa scelta
                    c.innerText = "O"; //scrivo nella casella 0
                    c.style.color = "black"; //colore nero
                  }
                });

                // dopo la cpu
                if (controllaVincitore(arr) == true) {
                  //controllo se vince
                  giocoAttivo = false; //se vince fermo giorno
                  schermataFine.classList.remove("nascosto"); //rendo visibile
                } else if (!arr.includes("")) {
                  //se è tutta piena la griglia invece
                  controllaPareggio(); //pareggip
                  schermataFine.classList.remove("nascosto"); //rendo visibile
                } else {
                  //altrimenti se non è ne vittoria ne pareggio
                  turno = true; // Ritorna il turno all'umano
                }
              }
            }, 800); // rispondi dopo tot ms
          }
        }
      }
    }
  });
});

btnRiavvia.addEventListener("click", function () {
  //se il bottone riavvia viene schiacciato
  giocoAttivo = true; //rigioco
  turno = true; //turno X
  arr = ["", "", "", "", "", "", "", "", ""]; //pulisce tutto

  //pulisco ogni casella
  caselle.forEach(function (casella) {
    casella.innerText = ""; //pulisco con ""
    casella.classList.remove("casella-vincente"); // Spegne l'effetto se si aveva vinto
  });

  document.getElementById("contenitore-turno").innerText = "X"; //rimetto che visivamente è il turno della X
  document.getElementById("messaggio").innerText = ""; //cancello scritte nell'H2
  schermataFine.classList.add("nascosto"); //nascondi i bottoni
});

btnHome.addEventListener("click", function () {
  //se la home viene schiacciata
  window.location.href = "Progetto_Home.html"; /*vado in cartella home */
});

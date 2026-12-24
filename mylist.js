// Plak hier je eigen API-sleutel van OMDb tussen de aanhalingstekens
const API_KEY = "48dea5a1";

// Dit is een "async" functie: hij moet wachten op internet
async function zoekFilm() {
  let zoekterm = document.getElementById("zoekveld").value;
  let plek = document.getElementById("resultaten");

  if (zoekterm === "") return;
  plek.textContent = "Zoeken...";

  // Het adres van de API, met jouw zoekterm erin
  let adres = "https://www.omdbapi.com/?apikey=" + API_KEY +
              "&type=movie&s=" + encodeURIComponent(zoekterm);

  try {
    // fetch haalt de gegevens op, await wacht tot ze binnen zijn
    let antwoord = await fetch(adres);
    let gegevens = await antwoord.json();

    plek.textContent = "";
    if (gegevens.Response === "False") {
      if (gegevens.Error === "Movie not found!") {
        plek.textContent = "Geen films gevonden.";
      } else if (gegevens.Error === "Too many results.") {
        plek.textContent = "Te veel resultaten. Typ een langere of preciezere titel, bijvoorbeeld 'Finding Nemo'.";
      } else {
        plek.textContent = "Fout: " + gegevens.Error;
      }
      return;
    }

    // Maak voor de eerste 8 films een vakje
    gegevens.Search.slice(0, 8).forEach(function (film, nummer) {
      let vakje = document.createElement("div");
      vakje.className = "vakje";

      // De eerste film wordt meteen de achtergrond
      if (nummer === 0) zetAchtergrond(film.Poster);

      // Ga je met je muis over een film, dan wordt dat de achtergrond
      vakje.onmouseover = function () {
        zetAchtergrond(film.Poster);
      };

      if (film.Poster !== "N/A") {
        let plaatje = document.createElement("img");
        plaatje.src = film.Poster;
        vakje.appendChild(plaatje);
      }

      let naam = document.createElement("p");
      naam.textContent = film.Title + " (" + film.Year + ")";
      vakje.appendChild(naam);

      let knop = document.createElement("button");
      knop.textContent = "Toevoegen";
      knop.onclick = function () {
        voegToe(film);
      };
      vakje.appendChild(knop);

      plek.appendChild(vakje);
    });
  } catch (fout) {
    plek.textContent = "Er ging iets mis met het ophalen.";
  }
}

// Zet de poster van een film als vervaagde achtergrond
function zetAchtergrond(poster) {
  if (poster === "N/A") return;
  document.getElementById("achtergrond").style.backgroundImage = 'url("' + poster + '")';
}

// Zet de gekozen film in de tabel
function voegToe(film) {
  let rij = document.getElementById("lijst").insertRow();

  let posterVakje = rij.insertCell();
  if (film.Poster !== "N/A") {
    let plaatje = document.createElement("img");
    plaatje.src = film.Poster;
    posterVakje.appendChild(plaatje);
  }

  rij.insertCell().textContent = film.Title;
  let statusVakje = rij.insertCell();
  statusVakje.textContent = document.getElementById("status").value;
  statusVakje.className = "status";
  rij.insertCell().textContent = document.getElementById("cijfer").value;

  let knop = document.createElement("button");
  knop.textContent = "Verwijder";
  knop.className = "verwijder";
  knop.onclick = function () {
    rij.remove();
  };
  rij.insertCell().appendChild(knop);
}

// ---------- Classe Viaggio ----------
// I nomi dei campi sono quelli della tabella MySQL (tutti minuscoli).
class Viaggio {
    constructor(dati) {
        this.id = dati.id;
        this.titolo = dati.titolo;
        this.prezzo = Number(dati.prezzo);
        this.imgviaggio = dati.imgviaggio;
        this.descrizionebreve = dati.descrizionebreve;
        this.descrizionecompleta = dati.descrizionecompleta;
    }

    get prezzoFormattato() {
        return "€ " + this.prezzo.toFixed(2);
    }

    // Crea la card con gli elementi DOM (textContent = nessun problema con apici o simboli)
    costruisciCard(alClick) {
        const card = document.createElement("div");
        card.className = "viaggio";

        const img = document.createElement("img");
        img.className = "viaggio-img";
        img.src = this.imgviaggio;
        img.alt = this.titolo;

        const info = document.createElement("div");
        info.className = "viaggio-info";

        const titolo = document.createElement("h4");
        titolo.className = "viaggio-titolo";
        titolo.textContent = this.titolo;

        const descrizione = document.createElement("p");
        descrizione.className = "viaggio-descrizione";
        descrizione.textContent = this.descrizionebreve;

        const prezzo = document.createElement("p");
        prezzo.className = "viaggio-prezzo";
        prezzo.textContent = this.prezzoFormattato;

        const bottone = document.createElement("button");
        bottone.type = "button";
        bottone.className = "viaggio-link";
        bottone.textContent = "Maggiori Info";
        bottone.addEventListener("click", () => alClick(this));

        info.append(titolo, descrizione, prezzo, bottone);
        card.append(img, info);
        return card;
    }
}

// ---------- Stato ----------
let viaggioScelto = null;

// ---------- Elenco viaggi ----------
async function recuperaDati() {
    const zonaViaggi = document.querySelector("#zonaViaggi");
    try {
        // Versione statica (GitHub Pages): usa i dati incorporati, senza server/MySQL.
        if (Array.isArray(window.VIAGGI_STATICI)) {
            mostraViaggi(window.VIAGGI_STATICI);
            return;
        }
        const risposta = await fetch("/api/viaggi");
        if (!risposta.ok) {
            throw new Error("Errore del server: " + risposta.status);
        }
        const dati = await risposta.json();
        mostraViaggi(dati);
    } catch (errore) {
        console.error(errore);
        zonaViaggi.textContent = "Impossibile caricare i viaggi. Riprova più tardi.";
    }
}

function mostraViaggi(viaggiDisponibili) {
    const zonaViaggi = document.querySelector("#zonaViaggi");
    zonaViaggi.innerHTML = "";

    viaggiDisponibili.forEach(riga => {
        const viaggio = new Viaggio(riga);
        zonaViaggi.appendChild(viaggio.costruisciCard(mostraDettaglio));
    });
}

// ---------- Dettaglio viaggio ----------
function mostraDettaglio(viaggio) {
    viaggioScelto = viaggio;

    document.querySelector("#viaggioImmagine").src = viaggio.imgviaggio;
    document.querySelector("#viaggioImmagine").alt = viaggio.titolo;
    document.querySelector("#viaggioTitolo").textContent = viaggio.titolo;
    document.querySelector("#viaggioDescrizione").textContent = viaggio.descrizionecompleta;
    document.querySelector("#viaggioPrezzo").textContent = viaggio.prezzoFormattato + " a persona";

    document.querySelector("#formPrenotazione").reset();
    document.querySelector("#esito").textContent = "";

    document.querySelector("#main").classList.add("nascosto");
    document.querySelector("#paginaViaggio").classList.remove("nascosto");
    window.scrollTo(0, 0);
}

function tornaIndietro() {
    document.querySelector("#paginaViaggio").classList.add("nascosto");
    document.querySelector("#main").classList.remove("nascosto");
    viaggioScelto = null;
}

// ---------- Prenotazione ----------
function confermaPrenotazione(evento) {
    evento.preventDefault();
    if (!viaggioScelto) return;

    const nome = document.querySelector("#nome").value.trim();
    const persone = Number(document.querySelector("#persone").value);
    const totale = (viaggioScelto.prezzo * persone).toFixed(2);

    document.querySelector("#esito").textContent =
        "Grazie " + nome + "! Hai scelto \"" + viaggioScelto.titolo + "\" per " +
        persone + (persone === 1 ? " persona" : " persone") + ". Totale: € " + totale;
}

// ---------- Avvio ----------
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#btnIndietro").addEventListener("click", tornaIndietro);
    document.querySelector("#linkViaggi").addEventListener("click", tornaIndietro);
    document.querySelector("#formPrenotazione").addEventListener("submit", confermaPrenotazione);
    recuperaDati();
});

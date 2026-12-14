// Pagina dettaglio (Cards.html) per la versione statica su GitHub Pages.
// Mostra il viaggio indicato da ?id=..., oppure il primo disponibile.
document.addEventListener("DOMContentLoaded", () => {
    const viaggi = window.VIAGGI_STATICI || [];
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    const viaggio = viaggi.find(v => v.id === id) || viaggi[0];
    if (!viaggio) return;

    const img = document.querySelector("#viaggioImmagine");
    img.src = viaggio.imgviaggio;
    img.alt = viaggio.titolo;
    document.querySelector("#viaggioTitolo").textContent = viaggio.titolo;
    document.querySelector("#viaggioPrezzo").textContent = "\u20AC " + Number(viaggio.prezzo).toFixed(2) + " a persona";
    document.querySelector("#viaggioDescrizione").textContent = viaggio.descrizionecompleta;

    document.querySelector("#formPrenotazione").addEventListener("submit", (evento) => {
        evento.preventDefault();
        const nome = document.querySelector("#nome").value.trim();
        const messaggio = document.querySelector("#messaggio");
        messaggio.textContent = "Grazie " + nome + "! Hai scelto \"" + viaggio.titolo + "\".";
        messaggio.classList.remove("nascosto");
    });
});

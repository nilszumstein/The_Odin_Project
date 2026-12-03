const container = document.getElementById("container");
const button = document.getElementById("neuesRaster");

function erstelleRaster(anzahl) {
    container.innerHTML = "";

    for (let i = 0; i < anzahl * anzahl; i++) {
        const feld = document.createElement("div");
        feld.classList.add("feld");
        feld.style.width = (100 / anzahl) + "%";
        feld.style.height = (100 / anzahl) + "%";

        feld.addEventListener("mouseover", function() {
            feld.classList.add("gefaerbt");
        });

        container.appendChild(feld);
    }
}

button.addEventListener("click", function() {
    let eingabe = prompt("Wie viele Felder pro Seite? (1 bis 100)");

    if (eingabe === null) {
        return;
    }

    let anzahl = Number(eingabe);

    if (Number.isInteger(anzahl) && anzahl >= 1 && anzahl <= 100) {
        erstelleRaster(anzahl);
    } else {
        alert("Bitte eine ganze Zahl von 1 bis 100 eingeben.");
    }
});

erstelleRaster(16);

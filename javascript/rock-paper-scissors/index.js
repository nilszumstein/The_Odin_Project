let spielerPunkte = 0;
let botPunkte = 0;
let spielVorbei = false;
const ergebnisDiv = document.getElementById("ergebnis");
const punkteDiv = document.getElementById("punkte");
const gewinnerDiv = document.getElementById("gewinner");

function playRound(userinput) {
    if (spielVorbei == true) {
        return;
    }

    let botinput = Math.floor(Math.random() * 3);

    if (userinput == botinput) {
        ergebnisDiv.textContent = "Unentschieden.";
    } else if ((userinput == 0 && botinput == 2) || (userinput == 1 && botinput == 0) || (userinput == 2 && botinput == 1)) {
        spielerPunkte = spielerPunkte + 1;
        ergebnisDiv.textContent = "Du hast die Runde gewonnen.";
    } else {
        botPunkte = botPunkte + 1;
        ergebnisDiv.textContent = "Du hast die Runde verloren.";
    }

    punkteDiv.textContent = "Du: " + spielerPunkte + " | Bot: " + botPunkte;

    if (spielerPunkte == 5) {
        gewinnerDiv.textContent = "Du hast das Spiel gewonnen!";
        spielVorbei = true;
    } else if (botPunkte == 5) {
        gewinnerDiv.textContent = "Der Bot hat das Spiel gewonnen!";
        spielVorbei = true;
    }
}

document.getElementById("schere").addEventListener("click", function () {
    playRound(0);
});
document.getElementById("stein").addEventListener("click", function () {
    playRound(1);
});
document.getElementById("papier").addEventListener("click", function () {
    playRound(2);
});
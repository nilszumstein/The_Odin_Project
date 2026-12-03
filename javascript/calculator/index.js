// ===== 1. Die vier Rechenfunktionen =====
function addiere(a, b) {
    return a + b;
}

function subtrahiere(a, b) {
    return a - b;
}

function multipliziere(a, b) {
    return a * b;
}

function dividiere(a, b) {
    return a / b;
}

// ===== 2. operate: sucht die passende Rechenfunktion aus =====
function operate(operator, a, b) {
    if (operator === "+") {
        return addiere(a, b);
    }
    if (operator === "-") {
        return subtrahiere(a, b);
    }
    if (operator === "*") {
        return multipliziere(a, b);
    }
    if (operator === "/") {
        return dividiere(a, b);
    }
}

// ===== 3. Der Speicher des Taschenrechners =====
let ersteZahl = "";
let operator = "";
let zweiteZahl = "";
let ergebnisAngezeigt = false;

const display = document.getElementById("display");

// ===== 4. Hilfsfunktionen =====
function zeigeAn() {
    if (ersteZahl === "") {
        display.textContent = "0";
        return;
    }

    let text = ersteZahl;
    if (operator !== "") {
        text = text + " " + operator;
    }
    if (zweiteZahl !== "") {
        text = text + " " + zweiteZahl;
    }
    display.textContent = text;
}

function alleLoeschen() {
    ersteZahl = "";
    operator = "";
    zweiteZahl = "";
    ergebnisAngezeigt = false;
}

// Rechnet ersteZahl operator zweiteZahl aus.
// Gibt true zurück, wenn es geklappt hat, und false bei Division durch 0.
function berechne() {
    let a = Number(ersteZahl);
    let b = Number(zweiteZahl);

    if (operator === "/" && b === 0) {
        alleLoeschen();
        display.textContent = "Nicht durch 0 teilen!";
        return false;
    }

    let ergebnis = operate(operator, a, b);
    ergebnis = Math.round(ergebnis * 1000000) / 1000000;

    ersteZahl = String(ergebnis);
    operator = "";
    zweiteZahl = "";
    return true;
}

// ===== 5. Was bei den einzelnen Tasten passiert =====
function zifferGedrueckt(ziffer) {
    if (ergebnisAngezeigt) {
        alleLoeschen();
    }

    if (operator === "") {
        ersteZahl = ersteZahl + ziffer;
    } else {
        zweiteZahl = zweiteZahl + ziffer;
    }
    zeigeAn();
}

function operatorGedrueckt(neuerOperator) {
    if (ersteZahl === "") {
        return;
    }

    if (zweiteZahl !== "") {
        let hatGeklappt = berechne();
        if (!hatGeklappt) {
            return;
        }
    }

    operator = neuerOperator;
    ergebnisAngezeigt = false;
    zeigeAn();
}

function gleichGedrueckt() {
    if (ersteZahl === "" || operator === "" || zweiteZahl === "") {
        return;
    }

    let hatGeklappt = berechne();
    if (hatGeklappt) {
        ergebnisAngezeigt = true;
        zeigeAn();
    }
}

// ===== 6. Die Tasten mit den Funktionen verbinden =====
const zifferTasten = document.querySelectorAll(".ziffer");
for (const taste of zifferTasten) {
    taste.addEventListener("click", function() {
        zifferGedrueckt(taste.textContent);
    });
}

const operatorTasten = document.querySelectorAll(".operator");
for (const taste of operatorTasten) {
    taste.addEventListener("click", function() {
        operatorGedrueckt(taste.textContent);
    });
}

document.getElementById("gleich").addEventListener("click", gleichGedrueckt);
document.getElementById("clear").addEventListener("click", function() {
    alleLoeschen();
    zeigeAn();
});

zeigeAn();

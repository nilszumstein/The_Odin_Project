while (true) {
    console.log("Wir Spielen Jetzt ScherenSteinPapier.")

    console.log("Wähle bitte:\n" +
        "0: Schere\n" +
        "1: Stein\n" +
        "2: Papier\n")


    let userinput = prompt();
    let botinput = Math.floor(Math.random() * 3);

    if ((userinput == 0 && botinput == 2) || (userinput == 1 && botinput == 0) || (userinput == 2 && botinput == 1)) {
        console.log("Du hast gewonnen\n");
    }
    if ((userinput == 2 && botinput == 0) || (userinput == 0 && botinput == 1) || (userinput == 1 && botinput == 2)) {
        console.log("Du hast verloren<n");
    }
    if (userinput == botinput) {
        console.log("Du hast ein Unentschieden gemacht.\n");
    }
}
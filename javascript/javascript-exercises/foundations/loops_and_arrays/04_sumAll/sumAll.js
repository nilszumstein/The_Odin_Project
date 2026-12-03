const sumAll = function(zahl1, zahl2) {
    if (!Number.isInteger(zahl1) || zahl1 < 0){
        return "ERROR";
    }
    if (!Number.isInteger(zahl2) || zahl2 < 0){
        return "ERROR";
    }
    let ergebniss = 0;
    for (let i = zahl1; i <= zahl2; i++) {
        ergebniss = ergebniss + i;
    }
    for (let i = zahl2; i <= zahl1; i++) {
        ergebniss = ergebniss + i;
    }
    return ergebniss;
};

// Do not edit below this line
module.exports = sumAll;

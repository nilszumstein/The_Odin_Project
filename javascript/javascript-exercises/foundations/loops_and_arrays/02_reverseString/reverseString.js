const reverseString = function(startString) {
    let ergebniss = "";
    for (let i = 0; i < startString.length; i++) {
        ergebniss = ergebniss + startString[startString.length - 1 - i];
    }
    return ergebniss;
};

// Do not edit below this line
module.exports = reverseString;

const repeatString = function(string, wieoft) {
    let ergebniss = "";
    if(wieoft < 0){
        return "ERROR";
    }
    for (let i = 0; i < wieoft; i++) {
        ergebniss = ergebniss + string;
    }
    return ergebniss;
};

// Do not edit below this line
module.exports = repeatString;

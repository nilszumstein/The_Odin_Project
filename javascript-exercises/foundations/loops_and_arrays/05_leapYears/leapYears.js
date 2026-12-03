const leapYears = function (jahreszahl) {


    if (jahreszahl % 4 === 0) {
        if (jahreszahl % 100 === 0) {
            if (jahreszahl % 400 === 0) {
                return true;
            }
            return false;
        }
        return true;
    }
    return false;
};

// Do not edit below this line
module.exports = leapYears;

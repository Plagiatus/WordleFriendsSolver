"use strict";
// full chain of logic:
//  numericToLetters(
//      base36To3(
//          base3To36(
//              lettersToNumeric("ccivc"))))
Object.defineProperty(exports, "__esModule", { value: true });
exports.filterWords = exports.numericToLetters = exports.lettersToNumeric = exports.base36To3 = exports.base3To36 = void 0;
const BASE = 36;
const LETTERS = ["i", "v", "c"];
function base3To36(base3) {
    let base10 = parseInt(base3, LETTERS.length);
    let base36 = base10.toString(BASE);
    return base36;
}
exports.base3To36 = base3To36;
function base36To3(base36) {
    let base10 = parseInt(base36, BASE);
    let base3 = base10.toString(LETTERS.length);
    return base3;
}
exports.base36To3 = base36To3;
/**
 * We can convert our letter input (iivcv) into an equivalent base 3 number (00121).
 * That makes it easier to store and use in code.
*/
function lettersToNumeric(input) {
    for (let i = 0; i < LETTERS.length; i++) {
        input = input.replaceAll(LETTERS[i], i.toString());
    }
    return input;
}
exports.lettersToNumeric = lettersToNumeric;
/**
 * Converting a base 3 number back to the human readable string representation.
*/
function numericToLetters(base3) {
    let input = base3.padStart(5, "0"); // make sure there are 5 digits
    for (let i = 0; i < LETTERS.length; i++) {
        input = input.replaceAll(i.toString(), LETTERS[i]);
    }
    return input;
}
exports.numericToLetters = numericToLetters;
function filterWords(words, info) {
    return words.filter((word) => {
        // corrects
        for (let i = 0; i < info.correct.length; i++) {
            let char = info.correct[i];
            if (!char || char == "-")
                continue;
            if (char != word[i])
                return false;
        }
        // valids
        for (let i = 0; i < info.valid.length; i++) {
            let val = info.valid[i];
            if (!val || val == "-")
                continue;
            for (let v of val) {
                if (!word.includes(v))
                    return false; // letter should be in the word at all
                if (word[i] == v)
                    return false; // letter shouldn't be in the position we know it's not
            }
        }
        // incorrects
        for (let inv of info.incorrect) {
            if (word.includes(inv))
                return false;
        }
        return true;
    });
}
exports.filterWords = filterWords;

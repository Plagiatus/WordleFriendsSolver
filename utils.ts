// full chain of logic:
//  numericToLetters(
//      base36To3(
//          base3To36(
//              lettersToNumeric("ccivc"))))

const BASE = 36;
const LETTERS = ["i", "v", "c"];

export function base3To36(base3: string): string {
    let base10 = parseInt(base3, LETTERS.length)
    let base36 = base10.toString(BASE);
    return base36;
}

export function base36To3(base36: string): string {
    let base10 = parseInt(base36, BASE);
    let base3 = base10.toString(LETTERS.length);
    return base3;
}
/**
 * We can convert our letter input (iivcv) into an equivalent base 3 number (00121).
 * That makes it easier to store and use in code.
*/
export function lettersToNumeric(input: string): string {
    for (let i = 0; i < LETTERS.length; i++){
        input = input.replaceAll(LETTERS[i], i.toString())
    }
    return input;
}
/**
 * Converting a base 3 number back to the human readable string representation.
*/
export function numericToLetters(base3: string): string {
    let input = base3.padStart(5, "0"); // make sure there are 5 digits
    for (let i = 0; i < LETTERS.length; i++){
        input = input.replaceAll(i.toString(), LETTERS[i])
    }
    return input;
}



export type AttemptInfo = {
    /** just a string with all the letters that aren't included in the word */
    incorrect: string,
    /** an array of known characters at the correct position */
    correct: string[],
    /** an array of known valid characters, in the position they're NOT in */
    valid: string[],
}

export function filterWords(words: string[], info: AttemptInfo): string[] {
    return words.filter((word) => {
        // corrects
        for (let i: number = 0; i < info.correct.length; i++) {
            let char = info.correct[i];
            if (!char || char == "-") continue;
            if (char != word[i]) return false;
        }

        // valids
        for (let i: number = 0; i < info.valid.length; i++) {
            let val = info.valid[i];
            if (!val || val == "-") continue;
            for(let v of val) {
                if (!word.includes(v)) return false; // letter should be in the word at all
                if (word[i] == v) return false; // letter shouldn't be in the position we know it's not
            }
        }

        // incorrects
        for (let inv of info.incorrect) {
            if (word.includes(inv)) return false;
        }
        return true;
    })
}
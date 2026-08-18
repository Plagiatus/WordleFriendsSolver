/*
See README on how to use this.
*/

import * as fs from "fs";
type Solution = {
    word: string,
    connections: { [overlap: string]: number }
}

const solutions: Solution[] = JSON.parse(fs.readFileSync("./combinations.json", { encoding: "utf8" }));


const inputs: string[] = process.argv.slice(2);
let options: string[] = findPossibleWordsOtherPeople(inputs.slice(3));

let finalOptions: string[] = normalWordleSolver(options, inputs[0].split(""), inputs[1].split(""), inputs[2].split(""));

console.log(finalOptions);

function findPossibleWordsOtherPeople(inputs: string[]) {
    let possibleSolutions: string[] = [];
    solution: for (let solution of solutions) {
        for (let input of inputs) {
            let amount: number = 1;
            if (input.length > 5) {
                amount = parseInt(input.substring(5))
                input = input.substring(0, 5);
            }
            if (!solution.connections[input]) {
                // not in list
                continue solution;
            }
            if (solution.connections[input] < amount) {
                // not the correct amount in list
                continue solution;
            }
        }
        possibleSolutions.push(solution.word);
    }

    return possibleSolutions;
}

function normalWordleSolver(words: string[], known: string[], valid: string[], invalid: string[]): string[] {
    return words.filter((word) => {
        // knowns
        for (let i: number = 0; i < known.length; i++) {
            let char = known[i];
            if (char == "-") continue;
            if (char != word[i]) return false;
        }

        // valids
        for (let val of valid) {
            if (val == "-") continue;
            if (!word.includes(val)) return false;
        }

        // invalids
        for (let inv of invalid) {
            if (word.includes(inv)) return false;
        }
        return true;
    })
}
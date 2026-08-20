/*
See README on how to use this.
*/

import * as fs from "fs";
import { base3To36, filterWords, lettersToNumeric } from "./utils";
type Solution = {
    word: string,
    connections: { [overlap: string]: number }
}

const solutions: Solution[] = JSON.parse(fs.readFileSync("./combinations.json", { encoding: "utf8" }));


const inputs: string[] = process.argv.slice(2);
let options: string[] = findPossibleWordsOtherPeople(inputs.slice(3));

let finalOptions: string[] = filterWords(options, {correct: inputs[0].split(""), valid: inputs[1].split("."), incorrect: inputs[2]});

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
            let base36 = base3To36(lettersToNumeric(input))
            if (!solution.connections[base36]) {
                // not in list
                continue solution;
            }
            if (solution.connections[base36] < amount) {
                // not the correct amount in list
                continue solution;
            }
        }
        possibleSolutions.push(solution.word);
    }

    return possibleSolutions;
}
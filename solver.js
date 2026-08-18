"use strict";
/*
See README on how to use this.
*/
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const solutions = JSON.parse(fs.readFileSync("./combinations.json", { encoding: "utf8" }));
const inputs = process.argv.slice(2);
let options = findPossibleWordsOtherPeople(inputs.slice(3));
let finalOptions = normalWordleSolver(options, inputs[0].split(""), inputs[1].split(""), inputs[2].split(""));
console.log(finalOptions);
function findPossibleWordsOtherPeople(inputs) {
    let possibleSolutions = [];
    solution: for (let solution of solutions) {
        for (let input of inputs) {
            let amount = 1;
            if (input.length > 5) {
                amount = parseInt(input.substring(5));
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
function normalWordleSolver(words, known, valid, invalid) {
    return words.filter((word) => {
        // knowns
        for (let i = 0; i < known.length; i++) {
            let char = known[i];
            if (char == "-")
                continue;
            if (char != word[i])
                return false;
        }
        // valids
        for (let val of valid) {
            if (val == "-")
                continue;
            if (!word.includes(val))
                return false;
        }
        // invalids
        for (let inv of invalid) {
            if (word.includes(inv))
                return false;
        }
        return true;
    });
}

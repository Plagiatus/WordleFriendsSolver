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
const utils_1 = require("./utils");
const solutions = JSON.parse(fs.readFileSync("./combinations.json", { encoding: "utf8" }));
const inputs = process.argv.slice(2);
let options = findPossibleWordsOtherPeople(inputs.slice(3));
let finalOptions = (0, utils_1.filterWords)(options, { correct: inputs[0].split(""), valid: inputs[1].split("."), incorrect: inputs[2] });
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
            let base36 = (0, utils_1.base3To36)((0, utils_1.lettersToNumeric)(input));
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

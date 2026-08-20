"use strict";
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
const answers = fs.readFileSync("./answers.txt", { encoding: "utf-8" }).split("\n");
const guesses = fs.readFileSync("./guesses.txt", { encoding: "utf-8" }).split("\n");
// analyze()
analyzeOrder();
function analyze() {
    const solutionsMap = [];
    for (let answer of answers) {
        const solution = { word: answer, connections: {} };
        for (let guess of guesses) {
            let result = getOverlapString(answer, guess);
            let storeString = (0, utils_1.base3To36)((0, utils_1.lettersToNumeric)(result));
            if (!solution.connections[storeString]) {
                solution.connections[storeString] = 0;
            }
            solution.connections[storeString]++;
        }
        solutionsMap.push(solution);
    }
    fs.writeFileSync("./combinations.json", JSON.stringify(solutionsMap), { encoding: "utf8" });
}
function getOverlapString(solution, input) {
    let result = [];
    for (let i = 0; i < input.length; i++) {
        // c correct
        // v valid but wrong position
        // i invalid / incorrect / wrong 
        if (input[i] == solution[i]) {
            result[i] = "c";
            continue;
        }
        if (solution.includes(input[i])) {
            let index = solution.indexOf(input[i]);
            if (solution[index] != input[index]) {
                result[i] = "v";
                continue;
            }
        }
        result[i] = "i";
    }
    return result.join("");
}
function analyzeOrder() {
    for (let answer of answers) {
        let possibleGames = calcPossibleSteps(answer);
        break;
    }
}
function calcPossibleSteps(solution, info = { correct: Array(5), valid: [], incorrect: "" }, depth = 0) {
    if (depth >= 6)
        return undefined;
    const words = (0, utils_1.filterWords)(guesses, info);
    for (let word of words) {
        let newInfo = getInfoFromAttempt(solution, word);
        console.log(newInfo);
        break;
    }
}
function mergeInfos(infoA, infoB) {
    let newInfo = { correct: Array(5), valid: [], incorrect: "" };
    newInfo.incorrect = infoA.incorrect + infoB.incorrect;
    for (let i = 0; i < newInfo.correct.length; i++) {
        newInfo.correct[i] = infoA.correct[i] ? infoA.correct[i] : infoB.correct[i];
        newInfo.valid[i] = infoA.valid[i] + infoB.valid[i];
    }
    return newInfo;
}
function getInfoFromAttempt(solution, attempt) {
    let incorrect = "";
    let correct = new Array(5);
    let valid = [];
    for (let i = 0; i < attempt.length; i++) {
        if (attempt[i] == solution[i]) {
            correct[i] = attempt[i];
            continue;
        }
        if (solution.includes(attempt[i])) {
            valid[i] = attempt[i];
            continue;
        }
        incorrect += attempt[i];
    }
    return { incorrect, correct, valid };
}

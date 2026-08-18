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
analyze();
function analyze() {
    const answers = fs.readFileSync("./answers.txt", { encoding: "utf-8" }).split("\n");
    const guesses = fs.readFileSync("./guesses.txt", { encoding: "utf-8" }).split("\n");
    const solutionsMap = [];
    for (let answer of answers) {
        const solution = { word: answer, connections: {} };
        for (let guess of guesses) {
            let result = getOverlapString(answer, guess);
            if (!solution.connections[result]) {
                solution.connections[result] = 0;
            }
            solution.connections[result]++;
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
            result[i] = "v";
            continue;
        }
        result[i] = "i";
    }
    return result.join("");
}

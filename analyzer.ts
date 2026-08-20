import * as fs from "fs";
import { base3To36, lettersToNumeric, filterWords, AttemptInfo, numericToLetters, base36To3 } from "./utils";

type Solution = {
    word: string,
    connections: { [overlap: string]: number }
}


const answers: string[] = fs.readFileSync("./answers.txt", { encoding: "utf-8" }).split("\n");
const guesses: string[] = fs.readFileSync("./guesses.txt", { encoding: "utf-8" }).split("\n");

// analyze()
analyzeOrder()

function analyze() {

    const solutionsMap: Solution[] = []
    for (let answer of answers) {
        const solution: Solution = { word: answer, connections: {} }
        for (let guess of guesses) {
            let result: string = getOverlapString(answer, guess);
            let storeString = base3To36(lettersToNumeric(result));
            if (!solution.connections[storeString]) {
                solution.connections[storeString] = 0;
            }
            solution.connections[storeString]++;
        }
        solutionsMap.push(solution);
    }

    fs.writeFileSync("./combinations.json", JSON.stringify(solutionsMap), { encoding: "utf8" });
}

function getOverlapString(solution: string, input: string): string {
    let result: string[] = [];
    for (let i: number = 0; i < input.length; i++) {
        // c correct
        // v valid but wrong position
        // i invalid / incorrect / wrong 
        if (input[i] == solution[i]) {
            result[i] = "c";
            continue;
        }
        if (solution.includes(input[i])) {
            let index = solution.indexOf(input[i])
            if(solution[index] != input[index]){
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
        let possibleGames = calcPossibleSteps(answer)
        break;
    }
}

function calcPossibleSteps(
    solution: string,
    info: AttemptInfo = { correct: Array<string>(5), valid: [], incorrect: "" },
    depth: number = 0,
) {
    if (depth >= 6) return undefined;
    const words = filterWords(guesses, info);
    for (let word of words) {
        let newInfo = getInfoFromAttempt(solution, word);
        newInfo = mergeInfos(newInfo, info);

        break;
    }
}

function mergeInfos(infoA: AttemptInfo, infoB: AttemptInfo): AttemptInfo {
    let newInfo: AttemptInfo = { correct: Array<string>(5), valid: [], incorrect: "" }
    newInfo.incorrect = infoA.incorrect + infoB.incorrect;
    for(let i: number = 0; i < newInfo.correct.length; i++) {
        newInfo.correct[i] = infoA.correct[i] ? infoA.correct[i] : infoB.correct[i];
        newInfo.valid[i] = infoA.valid[i] + infoB.valid[i];
    }
    return newInfo
}

function getInfoFromAttempt(solution: string, attempt: string): AttemptInfo & {} {
    let incorrect: string = "";
    let correct: string[] = new Array<string>(5);
    let valid: string[] = [];
    for (let i: number = 0; i < attempt.length; i++) {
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
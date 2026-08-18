import * as fs from "fs";

type Solution = {
    word: string,
    connections: { [overlap: string]: number }
}

analyze()

function analyze() {
    const answers: string[] = fs.readFileSync("./answers.txt", { encoding: "utf-8" }).split("\n");
    const guesses: string[] = fs.readFileSync("./guesses.txt", { encoding: "utf-8" }).split("\n");

    const solutionsMap: Solution[] = []
    for (let answer of answers) {
        const solution: Solution = { word: answer, connections: {} }
        for (let guess of guesses) {
            let result: string = getOverlapString(answer, guess);
            if (!solution.connections[result]) {
                solution.connections[result] = 0;
            }
            solution.connections[result]++;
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
            result[i] = "v";
            continue;
        }
        result[i] = "i";
    }
    return result.join("");
}

let pairs = [
    [0, ""],
    [0, "0"],
    [0, false],
    ["", false],
    [null, undefined],
    [null, false],
    [NaN, NaN],
    [1, "1"],
    [" \t\n ", 0]
];

let compteur = 0;

for (let i = 0; i < pairs.length; i++) {
    let a = pairs[i][0];
    let b = pairs[i][1];

    let egal = (a == b);
    let strict = (a === b);

    let aStringg = String(JSON.stringify(a)).padEnd(10);
    let bStringg = String(JSON.stringify(b)).padEnd(10);

    console.log(`${aStringg} == ${bStringg} -> ${egal} | ${aStringg} === ${bStringg} -> ${strict}`);

    if (egal && !strict) {
        compteur++;
    }
}

console.log('---');
console.log(`${compteur} paire(s) où == et === donnent des résultats différents`);
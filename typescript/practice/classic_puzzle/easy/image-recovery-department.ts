/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const inputs: string[] = readline().split(' ');
const h: number = parseInt(inputs[0], 10);
const _w: number = parseInt(inputs[1], 10);
const logLength: number = parseInt(readline(), 10);
const diagnosticLog: string = readline();
const lines: string[] = [];
for (let i = 0; i < h; i++) {
    const line: string = readline();
    lines.push(line);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const rangeArray: (from: number, to: number, step?: number) => number[] = (from: number, to: number, step: number = 1): number[] => {
    if (step > 0 && from <= to) {
        return [...Array(Math.floor((to - from + step) / step)).keys()].map(i => from + i * step);
    } else if (step < 0 && from >= to) {
        return [...Array(Math.floor((from - to + Math.abs(step)) / Math.abs(step))).keys()].map(i => from + i * step);
    } else {
        return [];
    }
};

const counterClock: <T>(grid: T[][]) => T[][] = <T>(grid: T[][]): T[][] => {
    const transpose: <T>(array: T[][]) => T[][] = <T>(array: T[][]): T[][] => {
        return array[0].map((_value, index) => array.map(row => row[index]));
    };

    return transpose(grid).reverse();
};

const diagnosticLogs: string[] = diagnosticLog.split(/\s+/);
const grid: string[][] = lines.map(line => line.split(''));
[...Array(logLength).keys()].forEach(() => {
    const [r, c, tempTurn, radius]: number[] = diagnosticLogs.splice(-4).map(l => parseInt(l, 10));
    const turn: number = ((tempTurn % 4) + 4) % 4;

    const rRangeArray: number[] = rangeArray(r - radius, r + radius);
    const cRangeArray: number[] = rangeArray(c - radius, c + radius);
    let targetGrid: string[][] = rRangeArray
        .map(rIndex => grid[rIndex])
        .map(row => cRangeArray.map(cIndex => row[cIndex]));
    [...Array(turn).keys()].forEach(() => {
        targetGrid = counterClock(targetGrid);
    });

    rRangeArray.forEach((ri, i) => {
        cRangeArray.forEach((cIndex, index) => {
            grid[ri][cIndex] = targetGrid[i][index];
        });
    });
});

const results: string[] = grid.map(row => row.join(''));

// console.log('Reconstructed Image.');
results.forEach(result => {
    console.log(result);
});

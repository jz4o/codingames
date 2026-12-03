/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const inputs1: string[] = readline().split(' ');
const H: number = parseInt(inputs1[0], 10);
const W: number = parseInt(inputs1[1], 10);
const rows: string[] = [];
for (let i = 0; i < H; i++) {
    const ROW: string = readline();
    rows.push(ROW);
}
const inputs2: string[] = readline().split(' ');
const R: number = parseInt(inputs2[0], 10);
const C: number = parseInt(inputs2[1], 10);

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const OVERLOAD: number = -1;

const rangeArray: (from: number, to: number, step?: number) => number[] = (from: number, to: number, step: number = 1): number[] => {
    if (step > 0 && from <= to) {
        return [...Array(Math.floor((to - from + step) / step)).keys()].map(i => from + i * step);
    } else if (step < 0 && from >= to) {
        return [...Array(Math.floor((from - to + Math.abs(step)) / Math.abs(step))).keys()].map(i => from + i * step);
    } else {
        return [];
    }
};

const grid: number[][] = rows.map(row => row.split('').map(c => parseInt(c, 10)));

// simulate cascade
grid[R][C]++;
while (grid.flat().some(v => v > 9)) {
    grid.forEach((row, rowIndex) => {
        row.forEach((value, columnIndex) => {
            if (value <= 9) {
                return;
            }

            const rowRangeArray: number[] = rangeArray(Math.max(rowIndex - 1, 0), Math.min(rowIndex + 1, H - 1));
            const columnRangeArray: number[] = rangeArray(Math.max(columnIndex - 1, 0), Math.min(columnIndex + 1, W - 1));
            rowRangeArray.forEach(ri => {
                columnRangeArray.forEach(ci => {
                    if (grid[ri][ci] === OVERLOAD) {
                        return;
                    }

                    grid[ri][ci]++;
                });
            });
            grid[rowIndex][columnIndex] = OVERLOAD;
        });
    });
}

// reset energy
grid.forEach(row => {
    row.forEach((value, index) => {
        row[index] = Math.max(value, 0);
    });
});

const results: string[] = grid.map(row => row.join(''));

// console.log('answer');
results.forEach(result => {
    console.log(result);
});

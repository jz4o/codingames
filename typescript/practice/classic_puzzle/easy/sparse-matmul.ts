/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const inputs1: string[] = readline().split(' ');
const _m: number = parseInt(inputs1[0], 10);
const _n: number = parseInt(inputs1[1], 10);
const _p: number = parseInt(inputs1[2], 10);
const inputs2: string[] = readline().split(' ');
const countA: number = parseInt(inputs2[0], 10);
const countB: number = parseInt(inputs2[1], 10);
const aInputRows: number[][] = [];
for (let i = 0; i < countA; i++) {
    const inputs3: string[] = readline().split(' ');
    const row: number = parseInt(inputs3[0], 10);
    const column: number = parseInt(inputs3[1], 10);
    const value: number = parseFloat(inputs3[2]);
    aInputRows.push([row, column, value]);
}
const bInputRows: number[][] = [];
for (let i = 0; i < countB; i++) {
    const inputs4: string[] = readline().split(' ');
    const row: number = parseInt(inputs4[0], 10);
    const column: number = parseInt(inputs4[1], 10);
    const value: number = parseFloat(inputs4[2]);
    bInputRows.push([row, column, value]);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

class Cell {
    row: number;
    column: number;
    value: number;

    constructor(row: number, column: number, value: number) {
        this.row = row;
        this.column = column;
        this.value = value;
    }

    toString() {
        const adjustedValue: string = Number.isInteger(this.value) ? this.value.toFixed(1) : this.value.toString();

        return `${this.row} ${this.column} ${adjustedValue}`;
    }
}

const aCells: Cell[] = aInputRows.map(([row, column, value]) => new Cell(row, column, value));
const bCells: Cell[] = bInputRows.map(([row, column, value]) => new Cell(row, column, value));

const resultCellObject: { [key: string]: number } = {};
aCells.forEach(aCell => {
    bCells.forEach(bCell => {
        if (aCell.column !== bCell.row) {
            return;
        }

        if (!(`${aCell.row},${bCell.column}` in resultCellObject)) {
            resultCellObject[`${aCell.row},${bCell.column}`] = 0;
        }
        resultCellObject[`${aCell.row},${bCell.column}`] += aCell.value * bCell.value;
    });
});

const resultCells: Cell[] = [];
Object.entries(resultCellObject).forEach(([key, value]) => {
    if (value === 0) {
        return;
    }

    const [row, column]: number[] = key.split(',').map(k => parseInt(k, 10));
    resultCells.push(new Cell(row, column, value));
});

const results: string[] = resultCells.toSorted((a, b) => {
    if (a.row !== b.row) {
        return a.row - b.row;
    }

    return a.column - b.column;
}).map(cell => cell.toString());

// console.log('row column value');
results.forEach(result => {
    console.log(result);
});

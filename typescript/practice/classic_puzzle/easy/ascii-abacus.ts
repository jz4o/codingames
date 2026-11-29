/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const rows: string[] = [];
for (let i = 0; i < 11; i++) {
    const row: string = readline();
    rows.push(row);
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

const BEADS_ROWS: { [key: string]: number[] } = {
    top: rangeArray(2, 3),
    bottom: rangeArray(5, 9),
};
const POINT_ROW: number = 4;
const BEADS_COLUMNS: number[] = rangeArray(5, 53, 4);

const digits: string[] = BEADS_COLUMNS.map(columnIndex => {
    const top: number = BEADS_ROWS.top.toReversed().findIndex(i => rows[i].charAt(columnIndex) === '|') * 5;
    const bottom: number = BEADS_ROWS.bottom.findIndex(i => rows[i][columnIndex] === '|');

    return (top + bottom).toString();
});

const pointIndex: number = BEADS_COLUMNS.findIndex(columnIndex => {
    return rows[POINT_ROW][columnIndex] === '.';
});
digits.splice(pointIndex + 1, 0, '.');

const result: string = digits
    .join('')
    .replace(/^0+/, '0').replace(/^0(?!\.)/, '')
    .replace(/(?<validDecimal>\.\d*?)0+$/, '$<validDecimal>').replace(/\.$/, '');

// console.log('value?');
console.log(result);

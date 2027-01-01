/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const inputs: string[] = readline().split(' ');
const n: number = parseInt(inputs[0], 10);
const g: number = parseInt(inputs[1], 10);
const rows: string[] = [];
for (let i = 0; i < n; i++) {
    const row: string = readline();
    rows.push(row);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const transpose: <T>(array: T[][]) => T[][] = <T>(array: T[][]): T[][] => {
    return array[0].map((_value, index) => array.map(row => row[index]));
};

const rangeArray: (from: number, to: number, step?: number) => number[] = (from: number, to: number, step: number = 1): number[] => {
    if (step > 0 && from <= to) {
        return [...Array(Math.floor((to - from + step) / step)).keys()].map(i => from + i * step);
    } else if (step < 0 && from >= to) {
        return [...Array(Math.floor((from - to + Math.abs(step)) / Math.abs(step))).keys()].map(i => from + i * step);
    } else {
        return [];
    }
};

interface Cell {
    rowIndex: number;
    columnIndex: number;
    value: string;
}

type JudgeResult = {
    message: string;
    grid: string[][];
}

class TicTacToe {
    grid: Cell[][];
    size: number;
    g: number;

    static PLAYER_MARKS: string[] = ['X', 'O'];
    static EMPTY: string = ' ';

    constructor(rows: string[], g: number) {
        this.grid = rows.map((row, rowIndex) => {
            return row.split('').map((value, columnIndex) => {
                return { rowIndex, columnIndex, value };
            });
        });
        this.size = rows.length;
        this.g = g;
    }

    judge: () => JudgeResult = (): JudgeResult => {
        let result: JudgeResult = null;

        const dupGrid: Cell[][] = structuredClone(this.grid);

        const checkFunctions: ((grid: Cell[][]) => JudgeResult)[] = [
            this._checkRows,
            this._checkColumns,
            this._checkDiagonalLeftBottomToRightTop,
            this._checkDiagonalLeftTopToRightBottom,
        ];
        checkFunctions.some(checkFunction => {
            result = checkFunction(dupGrid);
            return result !== null;
        });
        if (result !== null) {
            return result;
        }

        const isFilled: boolean = this.grid.flat().filter(cell => cell.value === TicTacToe.EMPTY).length === 0;

        const resultMessage: string = `The game ${isFilled ? 'ended in a draw!' : "isn't over yet!"}`;
        const resultGrid: string[][] = dupGrid.map(row => row.map(cell => cell.value));

        return { message: resultMessage, grid: resultGrid };
    };

    _checkRows: (grid: Cell[][]) => JudgeResult = (grid: Cell[][]): JudgeResult => {
        let result: JudgeResult = null;

        grid.some(row => {
            const rowValues: string[] = row.map(cell => cell.value);

            return TicTacToe.PLAYER_MARKS.some(mark => {
                if (!rowValues.join('').includes(mark.repeat(this.g))) {
                    return false;
                }

                rowValues.join('').replace(mark.repeat(this.g), '-'.repeat(this.g)).split('').forEach((value, index) => {
                    row[index].value = value;
                });

                const resultGrid: string[][] = grid.map(row => row.map(cell => cell.value));
                result = { message: `The winner is ${mark}.`, grid: resultGrid };

                return true;
            });
        });

        return result;
    };

    _checkColumns: (grid: Cell[][]) => JudgeResult = (grid: Cell[][]): JudgeResult => {
        let result: JudgeResult = null;

        const transposedGrid: Cell[][] = transpose(grid);
        transposedGrid.some(column => {
            const columnValues: string[] = column.map(cell => cell.value);

            return TicTacToe.PLAYER_MARKS.some(mark => {
                if (!columnValues.join('').includes(mark.repeat(this.g))) {
                    return false;
                }

                columnValues.join('').replace(mark.repeat(this.g), '|'.repeat(this.g)).split('').forEach((value, index) => {
                    column[index].value = value;
                });

                const resultGrid: string[][] = transpose(transposedGrid).map(row => row.map(cell => cell.value));
                result = { message: `The winner is ${mark}.`, grid: resultGrid };

                return true;
            });
        });

        return result;
    };

    _checkDiagonalLeftBottomToRightTop: (grid: Cell[][]) => JudgeResult = (grid: Cell[][]): JudgeResult => {
        let result: JudgeResult = null;

        rangeArray(0, (this.size - 1) * 2).some(indexValue => {
            const diagonalCells: Cell[] = grid.flat().filter(cell => cell.rowIndex + cell.columnIndex === indexValue).sort((a, b) => a.rowIndex - b.rowIndex);
            const diagonalValues: string[] = diagonalCells.map(cell => cell.value);

            return TicTacToe.PLAYER_MARKS.some(mark => {
                if (!diagonalValues.join('').includes(mark.repeat(this.g))) {
                    return false;
                }

                diagonalValues.join('').replace(mark.repeat(this.g), '/'.repeat(this.g)).split('').forEach((value, index) => {
                    diagonalCells[index].value = value;
                });

                const resultGrid: string[][] = grid.map(row => row.map(cell => cell.value));
                result = { message: `The winner is ${mark}.`, grid: resultGrid };

                return true;
            });
        });

        return result;
    };

    _checkDiagonalLeftTopToRightBottom: (grid: Cell[][]) => JudgeResult = (grid: Cell[][]): JudgeResult => {
        let result: JudgeResult = null;

        rangeArray((this.size - 1) * -1, this.size - 1).some(indexValue => {
            const diagonalCells: Cell[] = grid.flat().filter(cell => cell.rowIndex - cell.columnIndex === indexValue).sort((a, b) => a.rowIndex - b.rowIndex);
            const diagonalValues: string[] = diagonalCells.map(cell => cell.value);

            return TicTacToe.PLAYER_MARKS.some(mark => {
                if (!diagonalValues.join('').includes(mark.repeat(this.g))) {
                    return false;
                }

                diagonalValues.join('').replace(mark.repeat(this.g), '\\'.repeat(this.g)).split('').forEach((value, index) => {
                    diagonalCells[index].value = value;
                });

                const resultGrid: string[][] = grid.map(row => row.map(cell => cell.value));
                result = { message: `The winner is ${mark}.`, grid: resultGrid };

                return true;
            });
        });

        return result;
    };
}

const tictactoe: TicTacToe = new TicTacToe(rows, g);
const tictactoeResult: JudgeResult = tictactoe.judge();

const results: string[] = [
    ...tictactoeResult.grid.map(row => row.join('')),
    tictactoeResult.message,
];

// console.log('Answer');
results.forEach(result => {
    console.log(result);
});

/**
 * Compute the total score of a full Knister scorecard.
 **/

const inputRows: number[][] = [];
for (let i = 0; i < 5; i++) {
    const inputs: string[] = readline().split(' ');
    const inputRow: number[] = [];
    for (let j = 0; j < 5; j++) {
        const value: number = parseInt(inputs[j], 10);// a number on the scorecard, from 2 to 12
        inputRow.push(value);
    }
    inputRows.push(inputRow);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const transpose: <T>(array: T[][]) => T[][] = <T>(array: T[][]): T[][] => {
    return array[0].map((_value, index) => array.map(row => row[index]));
};

const getScore: (numbers: number[]) => number = (numbers: number[]): number => {
    const minNumber: number = Math.min(...numbers);
    const isStraight: boolean = numbers.map(n => n - minNumber).sort().join() === '0,1,2,3,4';

    const counts: number[] = [...new Set(numbers)].map(n => numbers.filter(num => num === n).length);

    if (isStraight && !numbers.includes(7)) {
        return 12;
    } else if (Math.max(...counts) === 5) {
        return 10;
    } else if (isStraight && numbers.includes(7)) {
        return 8;
    } else if (counts.sort().join() === '2,3') {
        return 8;
    } else if (Math.max(...counts) === 4) {
        return 6;
    } else if (Math.max(...counts) === 3) {
        return 3;
    } else if (counts.sort().join() === '1,2,2') {
        return 3;
    } else if (counts.includes(2)) {
        return 1;
    }

    return 0;
};

const grid: number[][] = inputRows.map(inputRow => [...inputRow]);

const lines: number[][] = [];
lines.push(...grid.map(row => [...row]));
lines.push(...transpose(grid).map(row => [...row]));
lines.push(...[...Array(2)].map(() => grid.map((row, index) => row[index])));
lines.push(...[...Array(2)].map(() => grid.map((row, index) => row.at(-index - 1))));

const scores: number[] = lines.map(line => getScore(line));

const result: string = scores.reduce((sum, score) => sum + score, 0).toString();

// console.log('answer'); // The total score of the scorecard
console.log(result);

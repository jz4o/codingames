/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const N: number = parseInt(readline(), 10);
const inputRows: number[][] = [];
for (let i = 0; i < N; i++) {
    const inputs: string[] = readline().split(' ');
    const D: number = parseInt(inputs[0], 10);
    const P: number = parseInt(inputs[1], 10);
    inputRows.push([D, P]);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

interface Assignment {
    index: number;
    daysRequired: number;
    penalty: number;
}

const assignments: Assignment[] = inputRows.map(([days, penalty], index) => {
    return { index: index + 1, daysRequired: days, penalty };
});

const sortedAssignments: Assignment[] = assignments.sort((a, b) => {
    const penaltyPerDaysA: number = a.penalty / a.daysRequired;
    const penaltyPerDaysB: number = b.penalty / b.daysRequired;

    return penaltyPerDaysA === penaltyPerDaysB ? a.index - b.index : penaltyPerDaysB - penaltyPerDaysA;
});

const sequence: string = sortedAssignments.map(assignment => assignment.index).join(' ');

let days: number = 0;
let totalPenalty: number = 0;
sortedAssignments.forEach(assignment => {
    totalPenalty += (days + assignment.daysRequired) * assignment.penalty;
    days += assignment.daysRequired;
});

const results: string[] = [sequence, totalPenalty.toString()];

// console.log('answer');
results.forEach(result => {
    console.log(result);
});

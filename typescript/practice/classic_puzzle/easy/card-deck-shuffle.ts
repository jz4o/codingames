/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const N: number = parseInt(readline(), 10);
const inputs: string[] = readline().split(' ');
const cards: string[] = [];
for (let i = 0; i < N; i++) {
    const card: string = inputs[i];
    cards.push(card);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const tempCards: string[] = [...cards];
const results: string[] = [];
while (tempCards.length > 0) {
    if (results.length > 0) {
        results.unshift(results.pop());
    }

    results.unshift(tempCards.pop());
}

const result: string = results.join(' ');

// console.log('answer');
console.log(result);

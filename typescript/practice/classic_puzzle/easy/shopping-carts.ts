/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const n: number = parseInt(readline(), 10);
const inputs: string[] = readline().split(' ');
const cartsArray: number[] = [];
for (let i = 0; i < n; i++) {
    const carts: number = parseInt(inputs[i], 10);
    cartsArray.push(carts);
}
const actions: string = readline();

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const tempCartsArray: number[] = [...cartsArray];
let isImpossible: boolean = false;
actions.split('').some(action => {
    if (action === 'R') {
        const minCarts: number = Math.min(...tempCartsArray);
        const index: number = tempCartsArray.lastIndexOf(minCarts);
        tempCartsArray[index]++;
    } else if (action === 'T') {
        const maxCarts: number = Math.max(...tempCartsArray);
        if (maxCarts === 0) {
            isImpossible = true;
            return true;
        }

        const index: number = tempCartsArray.indexOf(maxCarts);
        tempCartsArray[index]--;
    }

    return false;
});

const result: string = isImpossible ? 'IMPOSSIBLE' : tempCartsArray.join(' ');

// console.log('number of carts per line or IMPOSSIBLE');
console.log(result);

/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const n: number = parseInt(readline(), 10);
const inputRows: [number, string][] = [];
for (let i = 0; i < n; i++) {
    const inputs: string[] = readline().split(' ');
    const f: number = parseInt(inputs[0], 10);
    const [_, dir]: string[] = inputs;
    inputRows.push([f, dir]);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const forces: { [key: string]: number } = {};
['right', 'left', 'up', 'down'].forEach(dir => forces[dir] = 0);
inputRows.forEach(([f, dir]) => {
    const lowerDir: string = dir.toLowerCase();
    forces[lowerDir] += f;
});

const fx: number = forces.right - forces.left;
const fy: number = forces.up - forces.down;

const x: number = -fx;
const y: number = -fy;

const balancingForce: number = Math.sqrt(x**2 + y**2);

let theta: number = Math.atan(Math.abs(y) / Math.abs(x)) * 180 / Math.PI;
const baseTheta: number = x > 0 ? 0 : 180;
theta = x > 0 === y > 0 ? baseTheta + theta : baseTheta - theta;
theta %= 360;
if (theta < 0) {
    theta += 360;
}
if (isNaN(theta)) {
    theta = 0;
}

const results: string[] = [
    balancingForce.toFixed(2),
    theta.toFixed(2),
];

// console.log('answer');
results.forEach(result => {
    console.log(result);
});

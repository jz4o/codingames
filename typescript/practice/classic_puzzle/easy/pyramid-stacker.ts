/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const inputs: string[] = readline().split(' ');
const _n: number = parseInt(inputs[0], 10);
const h: number = parseInt(inputs[1], 10);
const cubes: string = readline();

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

const eachSlice: <T>(array: T[], n: number) => T[][] = <T>(array: T[], n: number): T[][] => {
    return [...Array(Math.ceil(array.length / n)).keys()].map(i => array.slice(i * n, i * n + n));
};

const transpose: <T>(array: T[][]) => T[][] = <T>(array: T[][]): T[][] => {
    return array[0].map((_value, index) => array.map(row => row[index]));
};

const pyramidViewCubes: string[][] = [];
rangeArray(1, h).reverse().reduce((prevCubeCount, layer) => {
    const layerCubeCount: number = layer**2;

    const layerCubes: string = cubes.slice(prevCubeCount, prevCubeCount + layerCubeCount) || '';
    const complementArray: null[] = Array(layer).fill(null);
    const layerTopViewCubeGrid: string[][] = eachSlice(layerCubes.split(''), layer).map(lineCubes => {
        return [...lineCubes, ...complementArray].slice(0, layer);
    });
    if (layerTopViewCubeGrid.length === 0) {
        layerTopViewCubeGrid.push([]);
    }

    const layerFrontViewCubes: string[] = transpose(layerTopViewCubeGrid).map(lineCubes => {
        return lineCubes.filter(cube => cube).at(-1) || ' ';
    });
    pyramidViewCubes.unshift(layerFrontViewCubes);

    return prevCubeCount + layerCubeCount;
}, 0);

const pyramidWidth: number = h * 2 - 1;

const results: string[] = pyramidViewCubes.map(layerFrontViewCubes => {
    const layerFrontViewCubesLine: string = layerFrontViewCubes.join(' ');
    const leftSpace: string = ' '.repeat(Math.trunc((pyramidWidth - layerFrontViewCubesLine.length) / 2));

    return `${leftSpace}${layerFrontViewCubesLine}`.trimEnd();
});

// console.log('pyramid');
results.forEach(result => {
    console.log(result);
});

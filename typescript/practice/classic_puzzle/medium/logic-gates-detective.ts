/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const input: string = readline();
const output: string = readline();
const n: number = parseInt(readline(), 10);
const rows: string[] = [];
for (let i = 0; i < n; i++) {
    const row: string = readline();
    rows.push(row);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

type NodeValues = { [key: string]: number };

class Rule {
    nodeA: string;
    operation: string;
    nodeB: string;
    nodeC: string;

    constructor(nodeA: string, operation: string, nodeB: string, nodeC: string) {
        this.nodeA = nodeA;
        this.operation = operation;
        this.nodeB = nodeB;
        this.nodeC = nodeC;
    }

    deduce: (nodeValues: NodeValues) => NodeValues = (nodeValues: NodeValues): NodeValues => {
        switch(this.operation) {
            case 'or':
                return this.#deduceOr(nodeValues);
            case 'xor':
                return this.#deduceXor(nodeValues);
            case 'and':
                return this.#deduceAnd(nodeValues);
            default:
                throw new Error('unknown operation');
        }
    };

    isFix: (nodeValues: NodeValues) => boolean = (nodeValues: NodeValues): boolean => {
        return [this.nodeA, this.nodeB, this.nodeC].every(node => node in nodeValues);
    };

    #deduceOr: (nodeValues: NodeValues) => NodeValues = (nodeValues: NodeValues): NodeValues => {
        let a: number = nodeValues[this.nodeA] ?? null;
        let b: number = nodeValues[this.nodeB] ?? null;
        let c: number = nodeValues[this.nodeC] ?? null;

        if (a === 1 || b === 1) {
            c = 1;
        }
        if (c === 0) {
            a = 0;
            b = 0;
        }
        if (a !== null && b !== null) {
            c = a | b;
        }
        if (a === 0 && c === 1) {
            b = 1;
        }
        if (b === 0 && c === 1) {
            a = 1;
        }

        const resultArray: (string|number)[][] = [[this.nodeA, a], [this.nodeB, b], [this.nodeC, c]].filter(([_node, value]) => value !== null);
        return Object.fromEntries(resultArray);
    };

    #deduceXor: (nodeValues: NodeValues) => NodeValues = (nodeValues: NodeValues): NodeValues => {
        let a: number = nodeValues[this.nodeA] ?? null;
        let b: number = nodeValues[this.nodeB] ?? null;
        let c: number = nodeValues[this.nodeC] ?? null;

        if (a !== null && b !== null) {
            c = a ^ b;
        }
        if (a !== null && c !== null) {
            b = a ^ c;
        }
        if (b !== null && c !== null) {
            a = b ^ c;
        }

        const resultArray: (string|number)[][] = [[this.nodeA, a], [this.nodeB, b], [this.nodeC, c]].filter(([_node, value]) => value !== null);
        return Object.fromEntries(resultArray);
    };

    #deduceAnd: (nodeValues: NodeValues) => NodeValues = (nodeValues: NodeValues): NodeValues => {
        let a: number = nodeValues[this.nodeA] ?? null;
        let b: number = nodeValues[this.nodeB] ?? null;
        let c: number = nodeValues[this.nodeC] ?? null;

        if (a === 0 || b === 0) {
            c = 0;
        }
        if (c === 1) {
            a = 1;
            b = 1;
        }
        if (a !== null && b !== null) {
            c = a & b;
        }
        if (a === 1 && c === 0) {
            b = 0;
        }
        if (b === 1 && c === 0) {
            a = 0;
        }

        const resultArray: (string|number)[][] = [[this.nodeA, a], [this.nodeB, b], [this.nodeC, c]].filter(([_node, value]) => value !== null);
        return Object.fromEntries(resultArray);
    };
}

const observations: NodeValues = {};
input.split(' ').forEach(v => {
    const [nodeName, valueStr]: string[] = v.split(':');
    observations[nodeName] = parseInt(valueStr, 10);
});

const expectedNodes: string[] = output.split(' ');

const rules: Rule[] = rows.map(row => {
    const [nodeA, operation, nodeB, _, nodeC]: string[] = row.split(' ');
    return new Rule(nodeA, operation, nodeB, nodeC);
});

const unknownNodes: string[] = [...expectedNodes];
const undeterminedRules: Rule[] = [...rules];
while (unknownNodes.length > 0) {
    undeterminedRules.forEach(rule => {
        const determinedNodes: NodeValues = rule.deduce(observations);
        Object.entries(determinedNodes).forEach(([node, value]) => {
            observations[node] = value;
        });
    });

    [...Array(undeterminedRules.length).keys()].reverse().forEach(index => {
        if (undeterminedRules[index].isFix(observations)) {
            undeterminedRules.splice(index, 1);
        }
    });
    [...Array(unknownNodes.length).keys()].reverse().forEach(index => {
        if (unknownNodes[index] in observations) {
            unknownNodes.splice(index, 1);
        }
    });
}

const result: string = expectedNodes.map(node => observations[node]).join('');

// console.log('answer');
console.log(result);

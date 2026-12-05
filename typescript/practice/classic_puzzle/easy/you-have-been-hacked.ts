/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const n: number = parseInt(readline(), 10);
const companies: string[] = [];
for (let i = 0; i < n; i++) {
    const company: string = readline();
    companies.push(company);
}
const a: number = parseInt(readline(), 10);
const attacks: string[] = [];
for (let i = 0; i < a; i++) {
    const attack: string = readline();
    attacks.push(attack);
}
// for (let i = 0; i < n; i++) {
//
//     // Write an answer using console.log()
//     // To debug: console.error('Debug messages...');
//
//     console.log('company:status');
// }

const PROTECTION_LEVEL: { [key: number]: { [key: string]: number } } = {
    0: {
        ps: 0,
        bf: 500,
        mi: 1000,
    },
    5: {
        ps: 0,
        bf: 5000,
        mi: 3000,
    },
    7: {
        ps: 10000,
        bf: Infinity,
        mi: Infinity,
    },
};

const attackSummary: { [key: string]: { [key: string]: number } } = {};
attacks.forEach(attack => {
    const [companyName, stage, strength]: string[] = attack.split(':');

    if (!(companyName in attackSummary)) {
        attackSummary[companyName] = { ps: 0, bf: 0, mi: 0 };
    }
    attackSummary[companyName][stage] += parseInt(strength, 10);
});

const results: string[] = companies.map(company => {
    const [name, plStr]: string[] = company.split(':');
    const pl: number = parseInt(plStr, 10);

    const protectionLevelKeys: number[] = Object.keys(PROTECTION_LEVEL).flatMap(key => parseInt(key, 10) <= pl ? parseInt(key, 10): []);
    const protectionLevelKey: number = Math.max(...protectionLevelKeys);
    const protectionLevel: { [key: string]: number } = PROTECTION_LEVEL[protectionLevelKey];

    const attackResult: string = Object.entries(attackSummary[name]).every(([key, value]) => protectionLevel[key] <= value) ? 'Hacked' : 'Blocked';

    return `${name}:${attackResult}`;
});

results.forEach(result => {
    console.log(result);
});

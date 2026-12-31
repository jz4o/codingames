/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const teams: string = readline();
const scores1: string = readline();
const scores2: string = readline();
// for (let i = 0; i < 2; i++) {
//
//     // Write an answer using console.log()
//     // To debug: console.error('Debug messages...');
//
//     console.log('Team name: score minutes_leading');
// }

class Point {
    timestamp: number;
    point: number;
    team: string;

    constructor(timestamp: number, point: number, team: string) {
        this.timestamp = timestamp;
        this.point = point;
        this.team = team;
    }

    static createPoints: (timesStr: string, point: number, team: string) => Point[] = (timesStr: string, point: number, team: string): Point[] => {
        if (!timesStr) {
            return [];
        }

        return timesStr.split(' ').map(t => new Point(parseInt(t, 10), point, team));
    };
}

interface LeadData {
    team: string;
    point: number;
    advantageTime: number;
};

const TRY: number = 5;
const CONVERSION: number = 2;
const PENALTY: number = 3;
const DROPPED: number = 3;

const MATCH_TIME: number = 80;

const eachCons: <T>(targetArray: T[], n: number) => T[][] = <T>(targetArray: T[], n: number): T[][] => {
    return [...Array(targetArray.length - n + 1).keys()].map(i => {
        return targetArray.slice(i, i + n);
    });
};

const [team1, team2]: string[] = teams.split(',');
const [try1, conversion1, penalty1, dropped1]: string[] = scores1.split(',');
const [try2, conversion2, penalty2, dropped2]: string[] = scores2.split(',');

const points: Point[] = [
    ...Point.createPoints(try1, TRY, team1),
    ...Point.createPoints(conversion1, CONVERSION, team1),
    ...Point.createPoints(penalty1, PENALTY, team1),
    ...Point.createPoints(dropped1, DROPPED, team1),
    ...Point.createPoints(try2, TRY, team2),
    ...Point.createPoints(conversion2, CONVERSION, team2),
    ...Point.createPoints(penalty2, PENALTY, team2),
    ...Point.createPoints(dropped2, DROPPED, team2),
    new Point(0, 0, ''),
    new Point(MATCH_TIME + 1, 0, ''),
];

points.sort((a, b) => a.timestamp - b.timestamp);

const leadData1: LeadData = { team: team1, point: 0, advantageTime: 0 };
const leadData2: LeadData = { team: team2, point: 0, advantageTime: 0 };

eachCons(points, 2).forEach(([left, right]) => {
    if (leadData1.point > leadData2.point) {
        leadData1.advantageTime += right.timestamp - left.timestamp;
    } else if (leadData1.point < leadData2.point) {
        leadData2.advantageTime += right.timestamp - left.timestamp;
    }

    [leadData1, leadData2].forEach(leadData => {
        if (leadData.team !== right.team) {
            return;
        }

        leadData.point += right.point;
    });
});

const results: string[] = [
    `${leadData1.team}: ${leadData1.point} ${leadData1.advantageTime}`,
    `${leadData2.team}: ${leadData2.point} ${leadData2.advantageTime}`,
];

results.forEach(result => {
    console.log(result);
});

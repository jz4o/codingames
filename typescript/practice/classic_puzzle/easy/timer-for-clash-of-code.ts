/**
 * Auto-generated code below aims at helping you parse
 * the standard input according to the problem statement.
 **/

const n: number = parseInt(readline(), 10);
const timeStamps: string[] = [];
for (let i = 0; i < n; i++) {
    const timeStamp: string = readline();
    timeStamps.push(timeStamp);
}

// Write an answer using console.log()
// To debug: console.error('Debug messages...');

const MAX_PLAYER_SIZE: number = 8;

const timeSeconds: number[] = timeStamps.map(timeStamp => {
    const [minutes, seconds]: number[] = timeStamp.split(':').map(s => parseInt(s, 10));

    return minutes * 60 + seconds;
});

let result: string;
if (timeSeconds.length === 0) {
    result = 'NO GAME';
} else {
    let limit: number = 0;
    timeSeconds.some((timeSecond, index) => {
        if (timeSecond < limit) {
            return true;
        }

        if (index === MAX_PLAYER_SIZE - 2) {
            limit = timeSecond;
            return true;
        }

        limit = timeSecond - Math.floor(256 / 2**index);

        return false;
    });

    if (limit < 0) {
       limit = 0;
    }

    const minutes: number = Math.floor(limit / 60);
    const seconds: number = limit % 60;

    result = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// console.log('m:ss');
console.log(result);

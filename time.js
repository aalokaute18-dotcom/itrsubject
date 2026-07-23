let totalSeconds = 500;

let hours = Math.floor(totalSeconds / 3600);
let minutes = Math.floor((totalSeconds % 3600) / 60);
let seconds = totalSeconds % 60;

console.log(hours + " hours " + minutes + " minutes " + seconds + " seconds");
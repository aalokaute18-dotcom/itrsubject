let number1 = 678954321;
let sum = 0;

while (number1 > 0) {
    sum += number1 % 10;
    number1 = Math.floor(number1 / 10);
}

console.log("Sum of Digits =", sum);
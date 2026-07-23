let num1 = 15;
let num2 = 5;
let operator = "*";

if (operator === "+") {
    console.log(num1 + num2);
} else if (operator === "-") {
    console.log(num1 - num2);
} else if (operator === "*") {
    console.log(num1 * num2);
} else if (operator === "/") {
    if (num2 !== 0) {
        console.log(num1 / num2);
    } else {
        console.log("Cannot divide by zero");
    }
} else {
    console.log("Invalid operator");
}
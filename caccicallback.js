function calculator(a, b, callback) {
    return callback(a, b);
}

function add(x, y) {
    return x + y;
}

function mult(x, y) {
    return x * y;
}

console.log(calculator(10, 5, add));   // 15
console.log(calculator(10, 5, mult));  // 50
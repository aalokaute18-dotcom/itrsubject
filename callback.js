function funA(a, callback) {
    console.log(a);
    callback();
}

function callbackFun() {
    console.log("It's callback");
}

funA(25, callbackFun);
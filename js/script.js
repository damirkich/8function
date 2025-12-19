const add = function (a, b, c) {
    return a + b + c
}

add(1, 2, 3);
console.log(add(1, 2, 3));


const fnA = function () {
    console.log("Started working A");
    fnB()
    console.log("Continiue working A");
}
const fnB = function () {
    console.log("Started working B");
}

console.log("Work - main");

fnA();
console.log("cnt work - main");



const count = function (countFrom, countTo, step) {
    console.log(
        `countFrom - ${countFrom}, countTo - ${countTo}, step - ${step}`
    );

    for (let i = countFrom; i < countTo; i+=step) {
        console.log(i);
    }
}
console.log(count(0, 10, 1));


// pattern guard clause - це спосіб використовувати можливість дострокового повернення з функції за допомогою оператора return, щоб зробити вкладені умовні вирази більш одновимірними.


const withdraw = function(amount, balance) {
    if (amount === 0) {
        console.log("enter more");
    } else if (amount > balance) {
        console.log("too much");
    } else {
        console.log("success");
    }
}

withdraw(0, 500);
withdraw(500, 300);
withdraw(70, 300);  

// pogano

function showMessage(name) {
    return "yo im a function";
}



function foo() {
    if(true) {}
    function bar() {

    }
}

//? Підняття зміних та функцій (hoisting) - це поведінка JavaScript, при якій оголошення змінних та функцій "піднімаються" на початок їхньої області видимості під час фази компіляції, ще до виконання коду. Це означає, що ви можете використовувати змінні та викликати функції до того, як вони були фактично оголошені в коді.

console.log(valueText);
var valueText = "helo";

if(true) {
    console.log(valueText);
    var valueText = "byee";
    console.log(valueText);
}


function hoistingEg() {
    console.log("start hoistin");
}



const sum = function() {
    let total = 0;
    for (let argument of arguments) {
        total += argument
    }

    return total;
}

console.log(sum(23 + 4 + 3));
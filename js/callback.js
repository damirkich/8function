//? Функція вищого порядку - функція, що приймає в якості параметрів інші функції або повертає функцію як результат.

//? Функція зворотного виклику (callback) - це функція, яка передається іншій функції як аргумент і та, в свою чергу, викликає передану функцію.

const printMessage = function(message) {
    message.split(' ');
    return `Message: ${message}`;
}


const loggedUser = function (callback) {
    if(true) {
       return callback('user logged in successfully');
    } else {
       return callback('Something went wrong.');
    }
}


console.log(loggedUser(printMessage));



const doHomework = function(subject, callback) {
    console.log(`Starting my hw`);
    callback();
    console.log("finished");
}

const alertFinished = function() {
    setTimeout(() => {
        console.log("in progress");
    }, 5000)
}

doHomework("math", alertFinished);



const filter = function(arr, test) {
    const filteredElements = [];

    for(const element of arr) {
        const passed = test(element);
        if(passed) {
            filteredElements.push(element);
        }
    }
    return filteredElements;
}


const fruits = [
  {
    name: "apple",
    price: 10,
    quantity: 200,
  },
  {
    name: "banana",
    price: 20,
    quantity: 100,
  },
  {
    name: "cherry",
    price: 30,
    quantity: 150,
  },
  {
    name: "elderberry",
    price: 40,
    quantity: 100,
  },
  {
    name: "fig",
    price: 50,
    quantity: 100,
  },
  {
    name: "grape",
    price: 60,
    quantity: 120,
  },
  {
    name: "pineapple",
    price: 70,
    quantity: 70,
  },
];

const cheaperFilter = function(fruit) {
    return fruit.price < 50;
}
const result = filter(fruits, cheaperFilter);
console.log("fruits cheaper than 50:", result);


//? Hoisting
//? 2 фази
//! 1 фаза - компіляція - код перевіряється на синтаксичні помилки та відбувається підняття зміних var та функції declaration вгору загальної області видимості
console.log(key);
var key = 1



console.log("Цього повідомлення не буде в консолі");

const value2 = 2

//? Підняття зміних та функцій (hoisting) - це поведінка JavaScript, при якій оголошення змінних та функцій "піднімаються" на початок їхньої області видимості під час фази компіляції, ще до виконання коду. Це означає, що ви можете використовувати змінні та викликати функції до того, як вони були фактично оголошені в коді.

// var valueText ;

console.log(valueText); // undefined
var valueText = "5" 

if(true) {
  console.log(valueText); // 5
  var valueText = "10"
  console.log(valueText); // 10
}


console.log(valueText); // 10


hoistingExample() // Запуск hoistingExample


function hoistingExample() {
  console.log("Запуск hoistingExample");
}

hoistingExample2() // Cannot access 'hoistingExample2' before initialization
const hoistingExample2 = function () {
  console.log("Запуск hoistingExample");
}




/// strilochni function


const handleSubmit = (username, email, age) => {
    const userData = {
        username, email, age
    }
}

let isSuccess = true;

if(isSuccess) {
    return userData;
} else {
    return "failed";
}


console.log(handleSubmit("test@gmail.com", "test", 20));
console.log(showFromData("test@gmail.com", "test", 20));


//? arguments - це масив який містить всі аргументи які були передані в функцію



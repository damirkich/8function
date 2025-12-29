
const countItems = function (array, condition) {
    let count = 0;
    
    for (let element of array) {
        if (condition(element)) {
            count++;
        }
    }
    
    return count;
}


const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];


const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;


console.log('Парних чисел:', countItems(numbers, isEven));     
console.log('Чисел більше 10:', countItems(numbers, isLarge)); 
console.log('Коротких слів:', countItems(words, isShort)); 



const calculate = (a, b, operation) => {
    return operation(a, b);
};


const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) {
        console.log('Error: cannot divide by 0');
    }
    return a / b;
};



    console.log(calculate(10, 5, add));   
    console.log(calculate(10, 5, subtract)); 
    console.log(calculate(10, 5, multiply)); 
    console.log(calculate(10, 5, divide)); 
    console.log(calculate(10, 0, divide)); 


//! використав ШІ бо не зрозумів, як робити :_(    
//! \/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/


function repeatMessage(times, messageCreator) {
    for (let i = 0; i < times; i++) {
        console.log(messageCreator(i));
    }
}


console.log('--- Тест 1: Прості повідомлення ---');
repeatMessage(3, (index) => `Повідомлення ${index + 1}`);

console.log('\n--- Тест 2: Відрахунок ---');
repeatMessage(5, (index) => `Залишилось: ${5 - index} разів`);

console.log('\n--- Тест 3: Різні дії залежно від індексу ---');
repeatMessage(4, (index) => {
    const actions = ['Сніданок', 'Робота', 'Обід', 'Відпочинок'];
    return `${index + 1}. ${actions[index]}`;
});

console.log('\n--- Тест 4: Математика ---');
repeatMessage(4, (index) => {
    const num = index + 1;
    return `${num}² = ${num * num}`;
});




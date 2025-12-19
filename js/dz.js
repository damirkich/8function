const logItems = function (array) {
    for (let i = 0; i < array.length; i++) {
        console.log(`${i + 1} - ${array[i]}`);
    }
}

logItems(['Banana', 'Cherry', 'Orange', 'Lemon']);


/////////////////


const calculatePrice = function (message, pricePerWord) {
    const words = message.split(' ');
    return words.length * pricePerWord;
}


console.log(calculatePrice('Helo world', 10)); 
console.log(calculatePrice('i like cookies', 20)); 
console.log(calculatePrice('lemons are yellow', 15)); 


//////////


const findLongesWord = function (string) {
    const words2 = string.split(' ');
    let longestWord = '';
    for (let word of words2) {
        if(word.length > longestWord.length) {
            longestWord = word;
        }
    }
    return longestWord
}

console.log(findLongesWord("I am never the last"));
console.log(findLongesWord("Are you gonna bite that"));
console.log(findLongesWord("Give me the pop"));
console.log(findLongesWord("no youu do"));
console.log(findLongesWord("up"));


////////


const stringSlice = function (string) {
    if(string.length <= 40) {
        return string
    } else {
        return string.slice(0, 40) + '...';
    } 
}

console.log(stringSlice("My name is damir"));
console.log(stringSlice("The presence of the lost souls cannot be sensed, as only the immortal chosen creatures can."));


//////


const checkForSpam = function (message) {
    const lowerCaseMessage = message.toLowerCase();
    return lowerCaseMessage.includes('spam') || lowerCaseMessage.includes('sale');
}


console.log(checkForSpam('Latest technology news'));
console.log(checkForSpam('JavaScript weekly newsletter')); 
console.log(checkForSpam('Get best sale offers now!')); 
console.log(checkForSpam('[SPAM] How to earn fast money?'));
console.log(checkForSpam('Sale SALE sAle')); 


//////


let input;
const numbers = [];
let total = 0;

while (true) {
    input = prompt('Enter a number');
    

    if (input === null) {
        break;
    }
    

    const number = Number(input);
    

    if (isNaN(number)) {
        alert('The number you entered is NOT a number. Enter another one.');
        continue;
    }
    

    numbers.push(number);
}


if (numbers.length > 0) {
    for (let number of numbers) {
        total += number;
    }
    console.log(`The sum is equal to ${total}`);
} else {
    console.log('The array is empty.');
}
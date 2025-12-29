const inputNameValue = '';
const validationName = inputNameValue.length > 0 ? true : false;

if(validationName) {
  console.log('Name is valid');
} else {
  console.log('Name is not valid');
}

const inputEmailValue = '';
const validationEmail = inputEmailValue.includes('@') ? true : false;

if(validationEmail) {
  console.log('Email is valid');
} else {
  console.log('Email is not valid');
}

const inputPasswordValue = '';
const validationPassword = inputPasswordValue.length > 8 ? true : false;


const registerInputs = ['username', 'password', 'passwordConfirm', 'email'];


//? Без паттерну Guard Clause
  //? Вкладеність умов 
  if(user) {
    if(user.name) {
      if(user.age >= 18) {
        console.log("Доступ дозволено");
      }  
    }
  }

  //? З паттерном Guard Clause

  //? return - повністю зупиняє виконання ф-ції
  if(!user) return 'Користувача не знайдено'
  if(!user.name) return
  if(user.age < 18) return;
  console.log("Доступ дозволено");



  /////////////////////////////////////////////////


  const logins = ['m4ngoDoge', 'k1widab3st', 'poly1scute', 'aj4xth3m4n'];
  const loginToFind = 'aj4xth3m4n';

  const loginDetect = function(login) {
    if (logins.includes(login)) {
      return "Login found!";
    } return "login was not found";
  }

  console.log(loginDetect(loginToFind));



const findSmallestNumber = function(numbers) {
  let smallestNumber = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if(numbers[i] < smallestNumber) {
      smallestNumber = numbers[i];
    }
  }
  return smallestNumber;
}

console.log(findSmallestNumber([3, 8, 12, -2, 15])); 
console.log(findSmallestNumber([100, 54, 8, 12, 47])); 
console.log(findSmallestNumber([7, 21, 84, 15, 4])); 
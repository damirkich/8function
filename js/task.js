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
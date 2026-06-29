function addNumbers(num1: number, num2: number): number {
    return num1 + num2;
}

console.log("Sum: " + addNumbers(5, 10));

function isOdd(num: number): boolean {
    return num % 2 !== 0;
}

console.log("Is 7 odd? " + isOdd(7));

function isEven(num:number):boolean{
        return num % 2 === 0;
}

console.log("Is 8 even? " + isEven(8));

function getUpper(word:string):string{
    return word.toUpperCase();
}

console.log("Uppercase: " + getUpper("typescript"));


function signUpUser(name:string, email:string, password:string,phoneNumber:number):string{
    return `User ${name} signed up with email: ${email}, phone number: ${phoneNumber}`;
}

console.log(signUpUser("John Doe", "johndoe@example.com", "password123", 1234567890));  


let loginUser = (username:string, password:string):string => {
    return `User ${username} logged in with password: ${password}`;
}

console.log(loginUser("johndoe", "password123"));


//assigning a value to a variable gives it a default value;
let loginuser = (username:string, password:string, rememberMe:boolean = false):string => {
    return `User ${username} logged in with password: ${password}. Remember me: ${rememberMe}`;
}

console.log(loginuser("johndoe", "password123"));

let hobbies = ["Reading", "Traveling", "Cooking"];

hobbies.map((hobby):string =>{
    console.log(`Hobby: ${hobby}`);
    hobby.toUpperCase();
    return hobby;
})


//void functions
let consoleError =(message:string):void =>{
    console.log(`Error: ${message}`);
}

//stops executions or throws an error
let handleError = (message:string):never =>{
    throw new Error(message);
}
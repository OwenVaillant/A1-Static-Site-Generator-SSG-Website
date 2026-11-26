// TypeScript is optional for this lab. The working site uses script.js.
// This file is kept as a reference starter from the class demo.
function greeter(person: string) {
    return "Hello, " + person;
}

let userName = "Daniel Hansen";
let greeting = document.querySelector('.greeting');

if (greeting) {
    greeting.textContent = greeter(userName);
}
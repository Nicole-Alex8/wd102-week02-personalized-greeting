console.log("Hello, ATINY!"); 

const firstName = "Nikki";
console.log("Welcome, " + firstName + "!");

let age = 32;
console.log("Age: " + age);

let favoriteMember = "Yunho";   
console.log("Fav: " + favoriteMember);

const isATINY = true;
console.log("ATINY: " + isATINY);

console.log(typeof firstName);

console.log(`Welcome, ${firstName}!`)
console.log(`Age: ${age}`)
console.log(`Fav: ${favoriteMember}`)
console.log(`ATINY: ${isATINY}`)

console.log(`My name is ${firstName}, I am ${age} years old, my favorite member is ${favoriteMember}, and my ATINY status is ${isATINY}`);

function createGreeting(name) {
    return `Hello, ${name}!`;
}
console.log(createGreeting("Wooyoung"));
console.log(createGreeting(firstName));
console.log(createGreeting(favoriteMember));

function createFanProfile(name, member) {
    return `My name is ${name} and I am a fan of ${member}`;
}
console.log(createFanProfile(firstName, favoriteMember));

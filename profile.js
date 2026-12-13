// profile.js - my profile card

const firstName = "Nino";
const city = "Tbilisi";
let age = 19;
let sessionsDone = 1;
const isStudent = true;

// Update completed sessions
sessionsDone = sessionsDone + 1;

// Print profile card
console.log("----- MY PROFILE -----");
console.log(`Hi, I am ${firstName}.`);
console.log(`I am ${age} years old.`);
console.log(`I live in ${city}.`);
console.log(`Am I a student? ${isStudent}`);
console.log(`Sessions completed: ${sessionsDone}`);
console.log("----------------------");

// Check variable types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
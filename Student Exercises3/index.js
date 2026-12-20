"use strict";
// 1: Add Types to a Function
function fullName(first, last) {
    return first + " " + last;
}
console.log(fullName("Amina", "Ali"));
// 2:Optional and Default Parameters
function registerUser(username, isAdmin, language = "english") {
    console.log("Username: " + username);
    console.log("Admin: " + isAdmin);
    console.log("Language: " + language);
}
registerUser("Amina");
registerUser("Ali", true, "somali");
// 3: Create a Safe Rest Function
function average(...scores) {
    return scores.reduce((a, b) => a + b, 0) / scores.length;
}
console.log(average(80, 90, 100));

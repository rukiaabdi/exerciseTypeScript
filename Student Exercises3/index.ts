// 1: Add Types to a Function
function fullName(first: string, last: string): string {
    return first + " " + last;
}

console.log(fullName("Amina", "Ali"));


// 2:Optional and Default Parameters
function registerUser(
    username: string,
    isAdmin?: boolean,
    language: string = "english"
): void {
    console.log("Username: " + username);
    console.log("Admin: " + isAdmin);
    console.log("Language: " + language);
}

registerUser("Amina");
registerUser("Ali", true, "somali");


// 3: Create a Safe Rest Function
function average(...scores: number[]): number {
    return scores.reduce((a, b) => a + b, 0) / scores.length;
}

console.log(average(80, 90, 100));
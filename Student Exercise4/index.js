"use strict";
function login(user) {
    console.log(`Username: ${user.username}`);
    console.log(`Password: ${user.password}`);
}
login({
    username: "Ali",
    password: "12345"
});
function login(user) {
    console.log(`Username: ${user.username}`);
    console.log(`Password: ${user.password}`);
    console.log(`Email: ${user.email}`);
}
login({
    username: "Ali",
    password: "12345"
});
login({
    username: "Hamza",
    password: "67890",
    email: "hamza@gmail.com"
});
const user = {
    id: 1,
    username: "Ali",
    password: "12345",
    email: "ali@gmail.com"
};
console.log(user);
user.id = 2;

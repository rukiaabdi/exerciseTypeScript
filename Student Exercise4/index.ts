interface User {
  username: string;
  password: string;
}

function login(user: User): void {
  console.log(`Username: ${user.username}`);
  console.log(`Password: ${user.password}`);
}

login({
  username: "Ali",
  password: "12345"
});

// optional

interface User {
  username: string;
  password: string;
  email?: string;
}

function login(user: User): void {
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


//readonly action
interface User {
  readonly id: number;
  username: string;
  password: string;
  email?: string;
}

const user: User = {
  id: 1,
  username: "Ali",
  password: "12345",
  email: "ali@gmail.com"
};

console.log(user);

user.id = 2; 


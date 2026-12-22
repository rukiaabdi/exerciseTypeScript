function echo<T>(input: T): T {
  return input;
}

const name = echo("Mascud");
console.log(name);

const age = echo(20);
console.log(age);

const numbers = echo([1, 2, 3]);
console.log(numbers);

const user = echo({ id: 1, name: "Faiza" });
console.log(user);

//Generic Interface
interface ApiResult<T> {
  status: string;
  data: T;
}

const stringResult: ApiResult<string> = {
  status: "success",
  data: "Done"
};

console.log(stringResult);

const userResult: ApiResult<{ id: number; name: string }> = {
  status: "success",
  data: { id: 1, name: "Faiza" }
};

console.log(userResult);

//First Element Function
function first<T>(items: T[]): T {
  return items[0];
}

const firstNum = first([1, 2, 3]);
console.log(firstNum);

const firstName = first(["Mascud", "Ayan", "Faiza"]);
console.log(firstName);

const firstUser = first([
  { id: 1, name: "Mascud" },
  { id: 2, name: "Faiza" }
]);

console.log(firstUser);
alert();

// ES6 + Array Advanced Practice Tasks

// TASK 1 – Employee Merge System (Spread Operator)
// You have:
// let empBasic = { name: "Naveen", role: "Trainee", salary: 20000 }
// let empPromotion = { role: "Developer", bonus: 10000 }
// Requirements:

// 1. Merge both objects using spread.
// 2. Update salary to 40000.
// 3. Add new property: experience: "2 years"
// 4. Print final employee object.-----------------------------------------------------------

let empBasic = { name: "Naveen", role: "Trainee", salary: 20000 };
let empPromotion = { role: "Developer", bonus: 10000 };

let employee = {
  ...empBasic,
  ...empPromotion,
  salary: 40000,
  experience: "2 years",
};

console.log(employee);

// TASK 2 – Shopping Cart (Spread + Array)
// let cart1 = ["Shoes", "Shirt"]
// let cart2 = ["Watch", "Cap"]
// Requirements:
// 5. Merge both carts.
// 6. Add "Bag" at the end.
// 7. Add "Socks" at the beginning.
// 8. Print final cart.-----------------------------------------------------------

let cart1 = ["Shoes", "Shirt"];
let cart2 = ["Watch", "Cap"];

let finalCart = ["Socks", ...cart1, ...cart2, "Bag"];

console.log(finalCart);

// TASK 3 – Rest Operator Salary Calculator
// Create function:
// calculateTotalSalary(baseSalary, ...bonuses)
// Requirements:
// 9. Add all bonus values.
// 10. Return total salary.
// 11. Example:
// calculateTotalSalary(30000, 2000, 3000, 5000)
// Expected Output: Total Salary: 40000-----------------------------------------------------------

function calculateTotalSalary(baseSalary, ...bonuses) {
  let totalBonus = bonuses.reduce((sum, b) => sum + b, 0);
  return baseSalary + totalBonus;
}

console.log("Total Salary:", calculateTotalSalary(30000, 2000, 3000, 5000));

// TASK 4 – Advanced Destructuring
// let student = {
// name: "Rahul",
// marks: { maths: 90, science: 85, english: 88 }
// }
// Requirements:
// 12. Destructure name.
// 13. Destructure maths and science.
// 14. Print:
// Rahul scored 90 in maths and 85 in science-----------------------------------------------------------

let student = {
  name: "Rahul",
  marks: { maths: 90, science: 85, english: 88 },
};

let { name } = student;
let { maths, science } = student.marks;

console.log(`${name} scored ${maths} in maths and ${science} in science`);

// TASK 5 – Array Manipulation
// let numbers = [10,20,30,40,50]
// Requirements:
// 15. Remove 30 using splice.
// 16. Add 25 in its place.
// 17. Reverse array.
// 18. Check if 50 exists.
// 19. Print final array.-----------------------------------------------------------

let numbers = [10, 20, 30, 40, 50];

numbers.splice(2, 1, 25); // remove 30, add 25
numbers.reverse();
let exists = numbers.includes(50);

console.log(numbers);
console.log("50 exists:", exists);

// TASK 6 – Flatten Data
// let apiData = [1,2,[3,4,[5,6,[7,8]]]]
// Requirements:
// 20. Convert into single array.
// 21. Print output.
// 22. Find index of 6.-----------------------------------------------------------

let apiData = [1, 2, [3, 4, [5, 6, [7, 8]]]];

let flatArray = apiData.flat(Infinity);
let indexOfSix = flatArray.indexOf(6);

console.log(flatArray);
console.log("Index of 6:", indexOfSix);

// TASK 7 – Sorting Problem
// let prices = [100, 5, 25, 300, 45]
// Requirements:
// 23. Sort in ascending order properly.
// 24. Sort in descending order properly.
// (Note: Use compare function)-----------------------------------------------------------

let prices = [100, 5, 25, 300, 45];

let asc = [...prices].sort((a, b) => a - b);
let desc = [...prices].sort((a, b) => b - a);

console.log("Ascending:", asc);
console.log("Descending:", desc);

// BONUS HARD TASK – Team Level
// let users = [
// {name: "A", salary: 20000},
// {name: "B", salary: 40000},
// {name: "C", salary: 30000}
// ]
// Requirements:
// 25. Increase everyone salary by 5000 using spread.
// 26. Return new updated array.
// 27. Sort based on salary (high to low).

let users = [
  { name: "A", salary: 20000 },
  { name: "B", salary: 40000 },
  { name: "C", salary: 30000 },
];

let updatedUsers = users.map((user) => ({
  ...user,
  salary: user.salary + 5000,
}));
updatedUsers.sort((a, b) => b.salary - a.salary);
console.log(updatedUsers);

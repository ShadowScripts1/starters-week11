import { calculateAverageAge, getActiveUserNames } from './mathUtils.js';

const users = [
    { name: 'Alice', age: 25, active: true },
    { name: 'Bob', age: 30, active: false },
    { name: 'Charlie', age: 35, active: true },
    { name: 'Diana', age: 28, active: true }
];

// Destructuring example: getting the first user
const [firstUser] = users;
console.log(`First user is: ${firstUser.name}`);

// Array methods used: filter and map in mathUtils.js, and find here
const specificUser = users.find(u => u.name === 'Bob');
console.log(`Found Bob: ${JSON.stringify(specificUser)}`);

const activeNames = getActiveUserNames(users);
const avgAge = calculateAverageAge(users);

// Template literals
console.log(`Active Users: ${activeNames.join(', ')}`);
console.log(`Average Age: ${avgAge.toFixed(2)}`);

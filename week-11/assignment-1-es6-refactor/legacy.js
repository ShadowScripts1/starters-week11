var users = [
    { name: 'Alice', age: 25, active: true },
    { name: 'Bob', age: 30, active: false },
    { name: 'Charlie', age: 35, active: true },
    { name: 'Diana', age: 28, active: true }
];

function getActiveUserNames(userList) {
    var result = [];
    for (var i = 0; i < userList.length; i++) {
        var user = userList[i];
        if (user.active) {
            result.push(user.name);
        }
    }
    return result;
}

function calculateAverageAge(userList) {
    var total = 0;
    for (var i = 0; i < userList.length; i++) {
        total += userList[i].age;
    }
    return total / userList.length;
}

var activeNames = getActiveUserNames(users);
var avgAge = calculateAverageAge(users);

console.log('Active Users: ' + activeNames.join(', '));
console.log('Average Age: ' + avgAge);

// rest operator is used to collect multiple elements into a single array or object. It is often used in function parameters to handle variable numbers of arguments, as well as in destructuring assignments.


function sum(...fruits) {
    console.log(fruits); // Output: ['apple', 'banana', 'orange']
    
}



sum('apple', 'banana', 'orange');






// find the sum of all number using rest operator



function sumNumbers(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log(sumNumbers(1, 2, 3, 4, 5)); // Output: 15





// find the average of all number using rest operator

function averageNumbers(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total / numbers.length;
}

console.log(averageNumbers(1, 2, 3, 4, 5)); // Output: 3





// lets add first name and last name using rest operator

function fullName(...name) {
console.log(name.join(' ')); // Output: John Doe


}




let firstName = 'John';
let lastName = 'Doe';

console.log([firstName, lastName].join(' '));
    // Output: John Doe


fullName('John', 'Doe');




// spread operator is used to expand an iterable (like an array or string) into individual elements. It can be used in various contexts, such as function calls, array literals, and object literals.


let array1 = [1, 2, 3];
let array2 = [4, 5, 6];

console.log(...array1); // Output: 1 2 3


let combinedArray = [...array1, ...array2];
console.log(combinedArray); // Output: [1, 2, 3, 4, 5, 6]


let newArray = [0, ...array1, 7];
console.log(newArray); // Output: [0, 1, 2, 3, 7]

//lets find out the maximum number in an array using spread operator

let numbers = [10, 20, 30, 40, 50];
let maxNumber = Math.max(...numbers);
console.log(maxNumber); // Output: 50


let str = "Hello";
let charArray = [...str];
console.log(charArray); // Output: ['H', 'e', 'l', 'l', 'o']



let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };

let combinedObj = { ...obj1, ...obj2 };
console.log(combinedObj); // Output: { a: 1, b: 2, c: 3, d: 4 }



console.log(obj1 + obj2); // Output: [object Object][object Object] (This is not a valid way to combine objects, it will just concatenate their string representations)





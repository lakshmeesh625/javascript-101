// execute a pieace of code for each item in an array
let fruits = ["apple", "banana", "cherry", "date"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


for (let fruit of fruits) {
    console.log(fruit);
}


for (let index in fruits) {
    console.log(fruits[index]);
}





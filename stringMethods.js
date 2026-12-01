// String Methods
let str = "Hello, World!";
console.log(str.length); // 13
console.log(str.toLowerCase()); // "hello, world!"
console.log(str.toUpperCase()); // "HELLO, WORLD!"
console.log(str.substring(0, 5)); // "Hello"
console.log(str.indexOf("World")); // 7
console.log(str.replace("World", "JavaScript")); // "Hello, JavaScript!"
console.log(str.split(", ")); // ["Hello", "World!"]
console.log(str.trim()); // "Hello, World!"
console.log(str.charAt(0)); // "H"
console.log(str.includes("Hello")); // true
console.log(str.startsWith("Hello")); // true
console.log(str.endsWith("!")); // true
console.log(str.repeat(2)); // "Hello, World!Hello, World!"
console.log(str.padStart(20, "*")); // "*******Hello, World!"
console.log(str.padEnd(20, "*")); // "Hello, World!*******"
console.log(str.slice(7, 12)); // "World"
console.log(str.substring(-4, -3));// empty string
console.log(str.slice(7, 5)); // "World"
console.log(str.substring(7, 5)); // "World"
console.log(str.split("")); // ["H", "e", "l", "l", "o", ",", " ", "W", "o", "r", "l", "d", "!"]
console.log(str.split("o")); // ["Hell", ", W", "rld!"]
console.log(str.slice(-6)); // "World!"



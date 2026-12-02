function hi() {
    let a = 10;
    console.log(a);
}

console.log(a); // ReferenceError: a is not defined


function hello() {
    var b = 20;
    console.log(b);
}
console.log(b); // ReferenceError: b is not defined


function greetings() {
    const c = 30;
    console.log(c);
}
console.log(c); // ReferenceError: c is not defined


let d = 40;
function welcome() {
    d = 50; // 50
}
console.log(d); // 50


let e = 60;
function welcomeBack() {
    let e = 70; 
    console.log(e); // 70
}


console.log(e); // 60





if (true) {
    var f = 80;
    let g = 90;
    const h = 100;
}

console.log(f); // 80
console.log(g); // ReferenceError: g is not defined
console.log(h); // ReferenceError: h is not defined





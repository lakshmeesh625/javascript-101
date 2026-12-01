/*let userName = prompt("Please enter your name:");
console.log(`Hello ${userName}`);



document.getElementById("mySubmit").onclick = function () {
    let result = document.getElementById("userName").value;
    document.getElementById("myR").textContent = result ;
}


*/

const PI = 3.14;

document.getElementById("rSubmit").onclick = function () {
    let radius = Number(document.getElementById("radius").value);
    let circumference = 2 * PI * radius
    document.getElementById("rResult").textContent = circumference ;
}






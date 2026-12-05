function hello(name, callback) {
    console.log("Hello, " + name + "!");
    callback();
}



hello("anirudh", function callbackf() {
    console.log("Callback function executed!");
})



// callback functions in a restaurant



function orderfood(food, callback) {
    console.log("Ordering " + food + "...");

    setTimeout(function() {
        console.log(food + " is ready!");
        callback(food);
    }, 3000);
}





function servefood(food) {
    console.log("Serving " + food + " to the customer.");
}


orderfood("Pizza", servefood);






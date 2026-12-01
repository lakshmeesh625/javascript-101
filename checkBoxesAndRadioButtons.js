




document.getElementById("submit").onclick = function () {

    if (document.getElementById("subscribe").checked) {
        console.log(`You are subscribed`);

    }
    
    else {
        console.log(`You aren't subscribed`);
    }


    if (document.getElementById("visa").checked) {
        console.log(`You have chosen visa`);
    }
    else if (document.getElementById("rupay").checked) {
        console.log(`you have chosen rupay `);
    }
    else if(document.getElementById("mastercard").checked){
        console.log(`You have chosen mastercard`);
    }

    else {
        console.log(`You havent chosen a payment method`);
    }




    
}



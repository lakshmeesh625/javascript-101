document.getElementById("ageSubmit").onclick = function () {
    let age = Number(document.getElementById("age").value);
    if (age > 100) {
        console.log(`You are too old you cant drive`);

    }

    else if (age === 0) {
        console.log(`0 is not a age`);
    }


    else if (age < 0){
        console.log(`Your  age cant be negative `);

    }

    else if (age >= 18) {
                console.log(`You can drive `);

    }


    else {
        console.log(`You dont qualify`);
    }
}





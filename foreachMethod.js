let array = [1, 2, 3, 4, 5];


array.forEach((element) => {
    console.log(element * 2);
});



function displayArrayElements(element) {
    console.log(element * 3);
}

array.forEach(displayArrayElements);





array2 = [2, 3, 4, 5, 6];


array2.forEach(function (element) {
    console.log(element * 4);
});




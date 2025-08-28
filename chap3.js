//Declaring userAge
var userAge = 23;
console.log(userAge);

//Updating userAge
userAge = 33;
console.log(userAge);


var thirdDemoArray = [1,2,3,4,5,6,7,8,9,10]

thirdDemoArray.sort(function(a, b){return a - b});
console.log("\nSorting in ascending order = " + thirdDemoArray);
thirdDemoArray.sort(function(a, b){return b - a});
console.log("Sorting in descending order = " + thirdDemoArray);
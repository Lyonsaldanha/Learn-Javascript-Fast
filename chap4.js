console.log(2===2);
console.log(2===3);

var input = prompt("Please enter a number: ");

if (input === '0')
{
    console.log("Hello");
    console.log("You entered 0");
}
else if (input > 0)
{
    console.log("You entered a positive number");
}
else if (input < 0)
    console.log("You entered a negative number");
else
{
    console.log("You did not enter a number")
}


var grade = prompt("Enter your grade: ");

switch (grade) {
    case "A+": 
    case "A":
        console.log("Distinction");
        break;
    case "B":
        console.log("B Grade");
        break;
    case "C":
        console.log("C Grade");
        break;
    default:
        console.log("Fail");
        break;
}
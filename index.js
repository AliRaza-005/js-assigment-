
//queston 1//   
var num = prompt("Enter a positive number:");
alert("Round off value: " + Math.round(num));
alert("Floor value: " + Math.floor(num));
alert("Ceil value: " + Math.ceil(num));

//question 2//
var num = prompt("Enter a negative number:");
num = parseFloat(num);

alert("Number: " + num);
alert("Round off value: " + Math.round(num));
alert("Floor value: " + Math.floor(num));
alert("Ceil value: " + Math.ceil(num));

//question 3//
var num = prompt("Enter a number:");
num = parseFloat(num);

alert("The absolute value of " + num + " is " + Math.abs(num));

//question 4//
var dice = Math.floor(Math.random() * 6) + 1;
alert("Random dice value: " + dice);

//question 5//
var toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
  alert("Random coin value: Tails");
} else {
  alert("Random coin value: Heads");
}






let x = 10, y = 5;

if(x > y) {
    console.log(x);
} else {
    console.log(y);
}
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", function(input) {
  let num1 = Number(input);

 if (num1 % 2 == 0) {
    console.log("Even");
 } else {
    console.log ("odd");
 }

rl.question("Enter first digit: ", function(input1) {
    rl.question("Enter Second digit : ", function(input2) {
        let num1 = Number(input1);
        let num2 = Number(input2);

        if (num1 > num2) {
            console.log(`The Larger number is ${num1}`);
        } else if (num2 > num1) {
            console.log(`The larger number is ${num2}`);
        }else {
            console.log("Both are equal");
        }
        rl.close();
    });
});
});
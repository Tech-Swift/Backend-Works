const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Input the first digit: ", function(input1) {
  rl.question("Input the second digit: ", function(input2) {

    let num1 = Number(input1);
    let num2 = Number(input2);

    let smallest = num1 < num2 ? num1 : num2;
    let largest  = num1 > num2 ? num1 : num2;

    let evenNumbers = [];
    let oddNumbers = [];

    // loop through range
    for (let i = smallest; i <= largest; i++) {
      if (i % 2 === 0) {
        evenNumbers.push(i);
      } else {
        oddNumbers.push(i);
      }
    }

    let oddCount = oddNumbers.length;
    let evenCount = evenNumbers.length;

    let evenSum = 0;
    for (let num of evenNumbers) {
        evenSum += num
    }

    let oddSum = 0;
     for(let num of oddNumbers){
        oddSum += num
     }

    console.log(`The count of even numbers is: ${evenCount}`);
    console.log("Even numbers:", evenNumbers);
    console.log(`The count of odd numbers is : ${oddCount}`);
    console.log("Odd numbers:", oddNumbers);
    console.log(`The sum of even numbers is : ${evenSum}`);
    console.log(`The sum of odd numbers is : ${oddSum}`)

    rl.close();
  });
});
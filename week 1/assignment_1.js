const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("input a number: ", function(input1) {
    let num =Number(input1)

    if (num % 2 == 0) {
        console.log(`${num} is Even`);
    } else {
        console.log(`${num} is Odd`)
    }
    for ( let i = 1; i <= 20; i++ ) {
        if (i % 2 === 0 ){
            console.log(`Even: ${i}`);
        }
        else {
            console.log(`Odd: ${i}`)
        }
    }

    rl.close();
});
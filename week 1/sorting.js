const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter the first digit: ", function(input1) {
    rl.question("Enter the second digit: ", function(input2) {
        rl.question("Enter the third digit: ", function(input3){
            let num1 = Number(input1);
            let num2 = Number(input2);
            let num3 = Number(input3);

            let first, second, third;

            if (num1 > num2 && num1 > num3){
                first = num1;

                if (num2 >= num3){
                    second = num2;
                    third = num3;
                } else {
                    second = num3;
                    third = num2;
                }
            }
            if (num2 > num1 && num2 > num3){
                first = num2;
                if(num1 >= num3){
                    second = num1;
                    third = num3;
                } else {
                    second = num3;
                    third = num1;
                }
            }
            if (num3 > num1 && num3 > num2) {
                first = num3;
                if (num1 >= num2) {
                    second = num1;
                    third = num2;
                } else {
                    second = num2;
                    third = num1;
                }
            }
            console.log(`Descending order: ${first}, ${second}, ${third}`);

            rl.close();
        });
    });
});
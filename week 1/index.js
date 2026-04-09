const name = "Gasharii";

console.log("Hello", name)

const customers = [ "James", "Agnes", "Emmanuel", "elizabeth"  ];

console.log(customers[1])

const identity = {
    "name" :"Eva",
    "Age" : "23",
    "status" : "Married",
    "occupation" : "Agent"
}

console.log(identity.name)

// traditional declaration of functions
function greet(name) {
    return "Hello, " + name + " and welcome !";
}

console.log(greet("Nelson"))

// arrow functions

const football = (team) => "club, " + team + " is wonderful";

console.log(football("Arsenal"))

function alarm(time){
    return "Waky waky, it is " + time + " go to school!";
}

console.log(alarm("9:00am"))

const masaa = (time) => "Oyaaah rise ni " + time + " twendee tujengee nchi";

console.log(masaa("9:00am"))
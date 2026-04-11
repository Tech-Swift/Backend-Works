// Student marks
let students = [
  { name: "David", marks: 80 },
  { name: "Vinoth", marks: 77 },
  { name: "Divya", marks: 88 },
  { name: "Ishitha", marks: 95 },
  { name: "Thomas", marks: 68 }
];

// Step 1: Compute total marks
let total = 0;

for (let i = 0; i < students.length; i++) {
  total += students[i].marks;
}

// Step 2: Compute average
let average = total / students.length;

console.log("Average Marks:", average);

// Step 3: Determine grade based on average
let grade;

if (average < 60) {
  grade = "F";
} else if (average < 70) {
  grade = "D";
} else if (average < 80) {
  grade = "C";
} else if (average < 90) {
  grade = "B";
} else {
  grade = "A";
}

console.log("Grade:", grade);
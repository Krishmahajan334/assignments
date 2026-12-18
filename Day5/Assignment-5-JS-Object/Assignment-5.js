const students = [
{
id: 1,
name: "Rahul Patil",
email: "rahul@gmail.com",
course: "MERN Stack",
marks: 85,
city: "Pune",
isActive: true,
},
{
id: 2,
name: "Priya Sharma",
email: "priya@gmail.com",
course: "Java",
marks: 92,
city: "Mumbai",
isActive: true,
},
{
id: 3,
name: "Amit Deshmukh",
email: "amit@gmail.com",
course: "Python",
marks: 68,
city: "Pune",
isActive: false,
},
{
id: 4,
name: "Sneha Joshi",
email: "sneha@gmail.com",
course: "MERN Stack",
marks: 75,
city: "Nashik",
isActive: true,
},
{
id: 5,
name: "Rohan Shinde",
email: "rohan@gmail.com",
course: "Java",
marks: 55,
city: "Mumbai",
isActive: true,
},
{
id: 6,
name: "Neha Pawar",
email: "neha@gmail.com",
course: "Python",
marks: 88,
city: "Pune",
isActive: true,
},
];

// Q1 Display all student records.
for (let e of students) {
  console.log(e)
}

// Q2 . Display only the name, email and course of each student using the map() method.
console.log("\n2. Student Name, Email, and Course:");
const studentDetails = students.map(({ name, email, course }) => ({
  name,
  email,
  course,
}));
console.log(studentDetails);

//Q3. Display all students enrolled in the MERN Stack course using the filter() method.

console.log("\n3. Students Enrolled in MERN Stack:");
const mernStudents = students.filter(
  (student) => student.course === "MERN Stack"
);
console.log(mernStudents);

//Q4  Display all students who have scored more than 75 marks using the filter() method.
console.log("\n4. Students having marks >75");
const highscorers= students.filter((students)=>students.marks >=75);
console.log(highscorers)

// Q5 Find the student whose ID is 3 using the find() method.
console.log("\n5. Students having ID = 3");
const studentsbyId= students.find((students)=>students.id === 3);
console.log(studentsbyId)

//Q6 Sort students by their marks in descending order using the sort() method.

console.log("\n6. Students Sorted by Marks (Descending):");
const sortedByMarks = [...students].sort((a, b) => b.marks - a.marks);
console.log(sortedByMarks);

//Q7  Display the names of all students in uppercase using the map() method.
console.log("\n7. Student Names in Uppercase:");
const uppercaseNames = students.map((student) => student.name.toUpperCase());
console.log(uppercaseNames);


//demo 
console.log("Students having id =5 ")

const stud=students.filter((students)=> students.id === 5);
console.log(stud)
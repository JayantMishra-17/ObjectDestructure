//  OBJECT de-Structuring

const course = {
  courseName: "javascript",
  price: "999",
  courseInstructure: "Jayant",
};

// console.log(course.courseName);

const { courseInstructure: Ins } = course; // de-structuring ho raha hai yahha par
// console.log(courseInstructure);
console.log(Ins); // ho gya yaha de-structuring

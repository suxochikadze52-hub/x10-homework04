// grade.js - grade for a score from 0 to 100

function showGrade(score) {
  if (score < 0 || score > 100) {
    console.log(`${score}: The score must be between 0 and 100.`);
    return;
  }

  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 51) {
    grade = "B";
  } else {
    grade = "F";
  }

  const result = score >= 51 ? "passed" : "not passed";
  let message;

  switch (grade) {
    case "A":
      message = "Excellent result!";
      break;
    case "B":
      message = "Good result.";
      break;
    case "F":
      message = "You did not pass this time.";
      break;
    default:
      message = "The grade could not be determined.";
  }

  console.log(`Score: ${score} | Grade: ${grade} | ${result} | ${message}`);
}

// Check the examples from the assignment.
const scores = [0, 50, 51, 91, 100];

for (const score of scores) {
  showGrade(score);
}

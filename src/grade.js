// Converts marks out of 100 into a grade and works out the class average.

function getGrade(marks) {
  if (typeof marks !== "number" || marks < 0 || marks > 100) {
    throw new Error("Marks must be a number between 0 and 100");
  }
  if (marks >= 96) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  if (marks >= 50) return "D";
  return "F";
}

function average(list) {
  if (list.length === 0) return 0;
  const total = list.reduce((sum, m) => sum + m, 0);
  return Math.round((total / list.length) * 100) / 100;
}

module.exports = { getGrade, average };

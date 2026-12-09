// Builds a small report into dist/ so the CI run has a build output to save.
const fs = require("fs");
const { getGrade, average } = require("../src/grade");

const marks = [92, 78, 65, 88, 45];
const report = {
  builtAt: new Date().toISOString(),
  commit: process.env.GITHUB_SHA || "local",
  students: marks.map((m, i) => ({ id: i + 1, marks: m, grade: getGrade(m) })),
  average: average(marks),
};

fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/report.json", JSON.stringify(report, null, 2));
console.log("Build done: dist/report.json");
console.log(report);

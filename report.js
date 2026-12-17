const { grades, PASS_SCORE } = require("./main");
const { calculateAverage } = require("./average");
const { findTopStudent } = require("./topStudent");
const { filterFailed } = require("./filterFailed");
const { addLetterGrade } = require("./letterGrade");

console.log("=== Анализ успеваемости ===");
console.log("Исходные данные:", grades);
console.log("");

console.log("1. Средний балл группы:", calculateAverage(grades));
console.log("2. Лучший студент:", findTopStudent(grades));
console.log("3. Должники (ниже " + PASS_SCORE + "):", filterFailed(grades, PASS_SCORE));
console.log("4. Итоговый массив с буквенными оценками:");
console.table(addLetterGrade(grades));
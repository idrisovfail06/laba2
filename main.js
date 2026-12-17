const { calculateAverage } = require("./average");
const { findTopStudent } = require("./topStudent");
const { filterFailed } = require("./filterFailed");
const { addLetterGrade } = require("./letterGrade");

// Жёстко заданные данные по условию
const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

const PASS_SCORE = 60;

module.exports = { grades, PASS_SCORE };
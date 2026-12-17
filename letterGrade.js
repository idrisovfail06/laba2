/**
 * Добавляет каждому студенту поле letter:
 * "A" (>=90), "B" (75–89), "C" (<75).
 * Возвращает НОВЫЙ массив (не мутирует исходный).
 * @param {Array<{name: string, score: number}>} data
 * @returns {Array<{name: string, score: number, letter: string}>}
 */
function addLetterGrade(data) {
    if (!Array.isArray(data)) {
        throw new Error("addLetterGrade: data должен быть массивом");
    }

    return data.map(student => {
        let letter;
        if (student.score >= 90) letter = "A";
        else if (student.score >= 75) letter = "B";
        else letter = "C";

        return { ...student, letter };
    });
}

module.exports = { addLetterGrade };
/**
 * Возвращает имя студента с максимальным баллом.
 * Если студентов несколько с одинаковым максимумом — вернёт имя первого.
 * @param {Array<{name: string, score: number}>} data
 * @returns {string}
 */
function findTopStudent(data) {
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error("findTopStudent: массив данных пуст или не является массивом");
    }

    const top = data.reduce((best, student) =>
        student.score > best.score ? student : best
    );

    return top.name;
}

module.exports = { findTopStudent };
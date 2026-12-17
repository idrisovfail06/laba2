/**
 * Вычисляет средний балл группы.
 * @param {Array<{name: string, score: number}>} data
 * @returns {number} средний балл (округлён до 2 знаков)
 */
function calculateAverage(data) {
    if (!Array.isArray(data) || data.length === 0) {
        throw new Error("calculateAverage: массив данных пуст или не является массивом");
    }

    const sum = data.reduce((acc, student) => acc + student.score, 0);
    return Math.round((sum / data.length) * 100) / 100;
}

module.exports = { calculateAverage };

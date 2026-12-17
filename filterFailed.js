/**
 * Возвращает массив имён студентов, чей балл ниже проходного.
 * @param {Array<{name: string, score: number}>} data
 * @param {number} passScore — проходной балл (по умолчанию 60)
 * @returns {string[]}
 */
function filterFailed(data, passScore = 60) {
    if (!Array.isArray(data)) {
        throw new Error("filterFailed: data должен быть массивом");
    }

    return data
        .filter(student => student.score < passScore)
        .map(student => student.name);
}

module.exports = { filterFailed };
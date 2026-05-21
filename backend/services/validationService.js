class ValidationService {
  /**
   * Санитизирует текстовое значение
   * @param {*} value - Значение для санитизации
   * @param {number} maxLength - Максимальная длина
   * @returns {string}
   */
  sanitizeText(value, maxLength = 255) {
    const raw = String(value || "");
    const noTags = raw.replace(/<[^>]*>/g, "");
    const cleaned = noTags.replace(/[<>`]/g, "").trim();
    return cleaned.slice(0, maxLength);
  }

  /**
   * Проверяет, является ли значение положительным целым числом
   * @param {*} value - Значение для проверки
   * @returns {boolean}
   */
  isPositiveInt(value) {
    return Number.isInteger(value) && value > 0;
  }

  /**
   * Проверяет, является ли значение неотрицательным целым числом
   * @param {*} value - Значение для проверки
   * @returns {boolean}
   */
  isNonNegativeInt(value) {
    return Number.isInteger(value) && value >= 0;
  }

  /**
   * Проверяет корректность email адреса
   * @param {*} value - Адрес для проверки
   * @returns {boolean}
   */
  isBasicEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }
}

module.exports = { ValidationService };

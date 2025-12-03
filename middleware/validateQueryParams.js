const { ERROR_TYPES, sendError } = require('../utils/errors')

// Middleware для валидации числовых параметров запроса
const validateQueryParams = (req, res, next) => {
    const {
        page,
        limit,
        minYear,
        maxYear,
        minPrice,
        maxPrice
    } = req.query

    // Проверка page
    if (page && (isNaN(parseInt(page)) || parseInt(page) < 1)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'page' должен быть положительным числом`)
    }

    // Проверка limit
    if (limit && (isNaN(parseInt(limit)) || parseInt(limit) < 1 || parseInt(limit) > 100)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'limit' должен быть числом от 1 до 100`)
    }

    // Проверка minYear
    if (minYear && isNaN(parseInt(minYear))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'minYear' должен быть числом`)
    }

    // Проверка maxYear
    if (maxYear && isNaN(parseInt(maxYear))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'maxYear' должен быть числом`)
    }

    // Проверка minPrice
    if (minPrice && isNaN(parseFloat(minPrice))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'minPrice' должен быть числом`)
    }

    // Проверка maxPrice
    if (maxPrice && isNaN(parseFloat(maxPrice))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `Параметр 'maxPrice' должен быть числом`)
    }
    
    // Валидация диапазонов
    if (minYear && maxYear && parseInt(minYear) > parseInt(maxYear)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'minYear' (${minYear}) не может быть больше 'maxYear' (${maxYear})`)
    }

    if (minPrice && maxPrice && parseFloat(minPrice) > parseFloat(maxPrice)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, `'minPrice' (${minPrice}) не может быть больше 'maxPrice' (${maxPrice})`)
    }

    next()
}

module.exports = validateQueryParams
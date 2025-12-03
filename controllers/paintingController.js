const paintings = require('../data/paintingsData')
const { ERROR_TYPES, sendError } = require('../utils/errors')
const {
    applySearch,
    applyFilters,
    applyPagination,
    applySorting,
} = require('../utils/paintingUtils')

const getPaintings = (req, res) => {
    try {
        // ИЗВЛЕКАЕМ ПАРАМЕТРЫ ПРАВИЛЬНО
        const {
            page = 1,
            limit = 10,
            search,
            genre,
            artist,
            minYear,
            maxYear,
            minPrice,
            maxPrice,
            isFeatured,
            sortBy,
            SortOrder = 'asc',
        } = req.query

        // СОЗДАЁМ ОБЪЕКТ ФИЛЬТРОВ
        const filters = { 
            genre, 
            artist, 
            minYear, 
            maxYear, 
            minPrice, 
            maxPrice, 
            isFeatured 
        }

        let result = applySearch(paintings, search?.toLowerCase())
        result = applyFilters(result, filters)
        result = applySorting(result, sortBy, SortOrder)
        const { data, pagination } = applyPagination(result, page, limit)

        const availableFilters = {
            genres: [...new Set(paintings.flatMap(p => p.genre || []))],
            artists: [...new Set(paintings.map(p => p.artist))],
            years: {
                min: Math.min(...paintings.map(p => p.year)),
                max: Math.max(...paintings.map(p => p.year)),
            },
            prices: {
                min: Math.min(...paintings.map(p => p.price || 0).filter(p => p > 0)),
                max: Math.max(...paintings.map(p => p.price || 0)),
            },
        }

        const response = {
            success: true,
            pagination,
            filters: {
                applied: Object.keys(req.query).length > 0 ? req.query : null,
                available: availableFilters,
            },
            data,
        }

        res.json(response)
    } catch (error) {
        console.error('Ошибка при получении картин:', error)
        sendError(res, ERROR_TYPES.SERVER_ERROR, error.message || 'Не удалось получить список картин')
    }
}

const getPaintingById = (req, res) => {
    try {
        const paintingId = parseInt(req.params.id)
        const painting = paintings.find(p => p.id === paintingId)
        if (!painting) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, `Картина с ID ${paintingId} не найдена`)
        }
        res.json({
            success: true,
            data: painting,
        })
    } catch (error) {
        console.error('Ошибка в getPaintingById:', error)
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось получить данные картины')
    }
}

const getPaintingsNumber = (req, res) => {
    res.json({ count: paintings.length })
}

const getFeaturedPaintings = (req, res) => {
    const featuredPaintings = paintings.filter(painting => painting.isFeatured === true)
    res.json({
        success: true,
        count: featuredPaintings.length,
        data: featuredPaintings,
    })
}

const getPaintingsByGenre = (req, res) => {
    try {
        const requestedGenre = req.params.genre
        const filteredPaintings = paintings.filter(painting =>
            painting.genre?.some(genre => genre.toLowerCase() === requestedGenre.toLowerCase())
        )
        res.json({
            success: true,
            count: filteredPaintings.length,
            genre: requestedGenre,
            data: filteredPaintings,
        })
    } catch (error) {
        console.error('Ошибка в getPaintingsByGenre:', error)
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Не удалось отфильтровать картины по жанру')
    }
}

module.exports = {
    getPaintings,
    getPaintingById,
    getFeaturedPaintings,
    getPaintingsByGenre,
    getPaintingsNumber,
}
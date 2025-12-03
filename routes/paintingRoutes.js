const express = require('express')
const router = express.Router()

// Импортируем контроллеры
const {
    getPaintings, 
    getPaintingById, 
    getPaintingsNumber,        // исправлено
    getFeaturedPaintings,      // исправлено
    getPaintingsByGenre
} = require('../controllers/paintingController')
const validateQueryParams = require('../middleware/validateQueryParams')

// Подключаем контроллеры к маршрутам
router.get('/', validateQueryParams, getPaintings)
router.get('/count', getPaintingsNumber)           // исправлено
router.get('/featured', getFeaturedPaintings)      // исправлено
router.get('/genre/:genre', getPaintingsByGenre)
router.get('/:id', getPaintingById)

module.exports = router
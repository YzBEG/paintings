// УДАЛИТЬ эту строку:
// const paintings = require('../data/paintingsData')

// Поиск по тексту в полях title, artist, description
const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings
    return paintings.filter(
        painting =>
            painting.title?.toLowerCase().includes(searchTerm) ||
            painting.artist?.toLowerCase().includes(searchTerm) ||
            painting.description?.toLowerCase().includes(searchTerm)
    )
}

// Применение фильтров
const applyFilters = (paintings, filters) => {
    let filtered = [...paintings]

    if (filters.genre) {
        const genreTerm = filters.genre.toLowerCase()
        filtered = filtered.filter(painting =>
            painting.genre?.some(g => g?.toLowerCase().includes(genreTerm))
        )
    }
    if (filters.artist) {
        const artistTerm = filters.artist.toLowerCase()
        filtered = filtered.filter(painting => 
            painting.artist?.toLowerCase().includes(artistTerm)
        )
    }
    if (filters.minYear) {
        const minYear = parseInt(filters.minYear)
        filtered = filtered.filter(painting => painting.year >= minYear)
    }
    if (filters.maxYear) {
        const maxYear = parseInt(filters.maxYear)
        filtered = filtered.filter(painting => painting.year <= maxYear)
    }

    if (filters.minPrice) {
        const minPrice = parseFloat(filters.minPrice)
        filtered = filtered.filter(painting => (painting.price || 0) >= minPrice)
    }

    if (filters.maxPrice) {
        const maxPrice = parseFloat(filters.maxPrice)
        filtered = filtered.filter(painting => (painting.price || 0) <= maxPrice)
    }

    // ИСПРАВЛЕНО: правильное сравнение isFeatured
    if (filters.isFeatured !== undefined) {
        const isFeatured = filters.isFeatured === 'true'
        filtered = filtered.filter(painting => painting.isFeatured === isFeatured)
    }

    return filtered
}

// Применение пагинации
const applyPagination = (paintings, page, limit) => {
    const pageNum = parseInt(page) || 1
    const limitNum = parseInt(limit) || 10
    const startIndex = (pageNum - 1) * limitNum
    const endIndex = startIndex + limitNum

    return {
        data: paintings.slice(startIndex, endIndex),
        pagination: {
            currentPage: pageNum,
            totalPages: Math.ceil(paintings.length / limitNum),
            itemsPerPage: limitNum,
            totalItems: paintings.length,
            hasNextPage: pageNum < Math.ceil(paintings.length / limitNum),
            hasPrevPage: pageNum > 1,
        },
    }
}

const applySorting = (paintings, sortBy, sortOrder = 'asc') => {
    if (!sortBy) return paintings

    const sorted = [...paintings]
    const direction = sortOrder.toLowerCase() === 'desc' ? -1 : 1

    sorted.sort((a, b) => {
        let valueA, valueB

        if (sortBy === 'dimensions.width') {
            valueA = a.dimensions?.width || 0
            valueB = b.dimensions?.width || 0
        } else if (sortBy === 'dimensions.height') {
            valueA = a.dimensions?.height || 0
            valueB = b.dimensions?.height || 0
        } else {
            valueA = a[sortBy] || ''
            valueB = b[sortBy] || ''
        }

        if (typeof valueA === 'string' && typeof valueB === 'string') {
            return direction * valueA.localeCompare(valueB)
        }

        return direction * ((valueA || 0) - (valueB || 0))
    })

    return sorted
}

module.exports = {
    applySearch,
    applyFilters,
    applyPagination,
    applySorting,
}
const { Router } = require('express')
const {
    getAllMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie
} = require('../controllers/movie.controller')
const { validateMovieBody, validateObjectId } = require('../middleware/validate')
const { isAuth } = require('../middleware/isAuth')

const router = Router()

router.get('/', getAllMovies)
router.get('/:id', validateObjectId('id'), getMovieById)
router.post('/', isAuth, validateMovieBody, createMovie)
router.put('/:id', isAuth, validateObjectId('id'), validateMovieBody, updateMovie)
router.delete('/:id', isAuth, validateObjectId('id'), deleteMovie)

module.exports = router

const Movie = require('../models/Movie')
const Director = require('../models/Director')

async function getAllMovies(req, res, next) {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1)
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10))
        const skip = (page - 1) * limit
        const filter = {}
        if (req.query.genre) filter.genre = req.query.genre
        if (req.query.year) filter.year = parseInt(req.query.year)

        const [movies, totalItems] = await Promise.all([
            Movie.find(filter).skip(skip).limit(limit).populate('director', 'name'),
            Movie.countDocuments(filter)
        ])

        res.status(200).json({
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            currentPage: page,
            data: movies
        })
    } catch (err) {
        next(err)
    }
}

async function getMovieById(req, res, next) {
    try {
        const movie = await Movie.findById(req.params.id).populate('director', 'name')
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' })
        }
        res.status(200).json(movie)
    } catch (err) {
        next(err)
    }
}

async function createMovie(req, res, next) {
    try {
        const { title, genre, year } = req.body
        const movie = await Movie.create({
            title,
            genre,
            year,
            director: req.user._id
        })
        await Director.findByIdAndUpdate(req.user._id, {
            $push: { movies: movie._id }
        })
        const populated = await movie.populate('director', 'name')
        res.status(201).json(populated)
    } catch (err) {
        next(err)
    }
}

async function updateMovie(req, res, next) {
    try {
        const movie = await Movie.findById(req.params.id)
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' })
        }
        if (movie.director.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not allowed to modify this movie' })
        }

        const { title, genre, year } = req.body
        const update = {}
        if (title !== undefined) update.title = title
        if (genre !== undefined) update.genre = genre
        if (year !== undefined) update.year = year

        const updated = await Movie.findByIdAndUpdate(req.params.id, update, {
            new: true,
            runValidators: true
        }).populate('director', 'name')

        res.status(200).json(updated)
    } catch (err) {
        next(err)
    }
}

async function deleteMovie(req, res, next) {
    try {
        const movie = await Movie.findById(req.params.id)
        if (!movie) {
            return res.status(404).json({ message: 'Movie not found' })
        }
        if (movie.director.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not allowed to modify this movie' })
        }

        await Movie.findByIdAndDelete(req.params.id)
        await Director.findByIdAndUpdate(movie.director, {
            $pull: { movies: movie._id }
        })
        res.status(204).send()
    } catch (err) {
        next(err)
    }
}

module.exports = { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie }

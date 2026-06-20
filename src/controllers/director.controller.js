const Director = require('../models/Director')
const Movie = require('../models/Movie')

async function getAllDirectors(req, res, next) {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1)
        const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10))
        const skip = (page - 1) * limit

        const [directors, totalItems] = await Promise.all([
            Director.find().skip(skip).limit(limit).populate('movies'),
            Director.countDocuments()
        ])

        res.status(200).json({
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            currentPage: page,
            data: directors
        })
    } catch (err) {
        next(err)
    }
}

async function getDirectorById(req, res, next) {
    try {
        const director = await Director.findById(req.params.id).populate('movies')
        if (!director) {
            return res.status(404).json({ message: 'Director not found' })
        }
        res.status(200).json(director)
    } catch (err) {
        next(err)
    }
}

async function createDirector(req, res, next) {
    try {
        const { name, email, password } = req.body
        const existing = await Director.findOne({ email })
        if (existing) {
            return res.status(409).json({ message: 'Email already registered' })
        }
        const bcrypt = require('bcryptjs')
        const hashedPassword = await bcrypt.hash(password, 12)
        const director = await Director.create({ name, email, password: hashedPassword })
        res.status(201).json(director)
    } catch (err) {
        next(err)
    }
}

async function updateDirector(req, res, next) {
    try {
        const director = await Director.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name },
            { new: true, runValidators: true }
        ).populate('movies')
        if (!director) {
            return res.status(404).json({ message: 'Director not found' })
        }
        res.status(200).json(director)
    } catch (err) {
        next(err)
    }
}

async function deleteDirector(req, res, next) {
    try {
        const director = await Director.findByIdAndDelete(req.params.id)
        if (!director) {
            return res.status(404).json({ message: 'Director not found' })
        }
        await Movie.deleteMany({ director: req.params.id })
        res.status(204).send()
    } catch (err) {
        next(err)
    }
}

module.exports = { getAllDirectors, getDirectorById, createDirector, updateDirector, deleteDirector }

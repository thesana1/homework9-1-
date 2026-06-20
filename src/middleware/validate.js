const mongoose = require('mongoose')
const { validateDirector } = require('../validations/director.validation')
const { validateMovie } = require('../validations/movie.validation')
const { validateLogin } = require('../validations/auth.validation')

function validateDirectorBody(req, res, next) {
    const result = validateDirector(req.body)
    if (!result.success) {
        const messages = result.error.issues.map(i => i.message)
        return res.status(400).json({ message: messages.join(', ') })
    }
    req.body = result.data
    next()
}

function validateMovieBody(req, res, next) {
    const result = validateMovie(req.body)
    if (!result.success) {
        const messages = result.error.issues.map(i => i.message)
        return res.status(400).json({ message: messages.join(', ') })
    }
    req.body = result.data
    next()
}

function validateLoginBody(req, res, next) {
    const result = validateLogin(req.body)
    if (!result.success) {
        const messages = result.error.issues.map(i => i.message)
        return res.status(400).json({ message: messages.join(', ') })
    }
    req.body = result.data
    next()
}

function validateObjectId(paramName) {
    return (req, res, next) => {
        if (!mongoose.Types.ObjectId.isValid(req.params[paramName])) {
            return res.status(400).json({ message: `Invalid ${paramName}` })
        }
        next()
    }
}

module.exports = { validateDirectorBody, validateMovieBody, validateLoginBody, validateObjectId }

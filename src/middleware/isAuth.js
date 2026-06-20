const jwt = require('jsonwebtoken')
const Director = require('../models/Director')

async function isAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Unauthorized' })
        }

        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const director = await Director.findById(decoded.id)

        if (!director) {
            return res.status(401).json({ message: 'Unauthorized' })
        }

        req.user = director
        next()
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized' })
    }
}

module.exports = { isAuth }

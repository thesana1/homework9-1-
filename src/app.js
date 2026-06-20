const express = require('express')
const cors = require('cors')
const directorRoutes = require('./routes/director.route')
const movieRoutes = require('./routes/movie.route')
const authRoutes = require('./routes/auth.route')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes)
app.use('/api/directors', directorRoutes)
app.use('/api/movies', movieRoutes)

app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(err.status || 500).json({
        message: err.message || 'Internal server error'
    })
})

module.exports = app

const mongoose = require('mongoose')

const MovieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Movie title is required'],
        trim: true
    },
    genre: {
        type: String,
        required: [true, 'Genre is required'],
        trim: true
    },
    year: {
        type: Number,
        required: [true, 'Year is required']
    },
    director: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Director',
        required: [true, 'Director ID is required']
    }
}, { timestamps: true })

module.exports = mongoose.model('Movie', MovieSchema)

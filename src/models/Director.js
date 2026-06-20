const mongoose = require('mongoose')

const DirectorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Director name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password is required']
    },
    movies: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Movie'
    }]
}, { timestamps: true })

module.exports = mongoose.model('Director', DirectorSchema)

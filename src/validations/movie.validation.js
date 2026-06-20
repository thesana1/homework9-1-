const { z } = require('zod')

const createMovieSchema = z.object({
    title: z.string({
        required_error: 'Title is required',
        invalid_type_error: 'Title must be a string'
    }).min(1, 'Title cannot be empty'),
    genre: z.string({
        required_error: 'Genre is required',
        invalid_type_error: 'Genre must be a string'
    }).min(1, 'Genre cannot be empty'),
    year: z.number({
        required_error: 'Year is required',
        invalid_type_error: 'Year must be a number'
    }).int('Year must be an integer').min(1888, 'Year must be 1888 or later')
})

function validateMovie(data) {
    return createMovieSchema.safeParse(data)
}

module.exports = { validateMovie }

const { z } = require('zod')

const loginSchema = z.object({
    email: z.string({
        required_error: 'Email is required',
        invalid_type_error: 'Email must be a string'
    }).email('Invalid email format'),
    password: z.string({
        required_error: 'Password is required',
        invalid_type_error: 'Password must be a string'
    }).min(1, 'Password cannot be empty')
})

function validateLogin(data) {
    return loginSchema.safeParse(data)
}

module.exports = { validateLogin }

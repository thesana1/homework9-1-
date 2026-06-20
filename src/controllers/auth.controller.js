const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Director = require('../models/Director')

async function register(req, res, next) {
    try {
        const { name, email, password } = req.body

        const existing = await Director.findOne({ email })
        if (existing) {
            return res.status(409).json({ message: 'Email already registered' })
        }

        const hashedPassword = await bcrypt.hash(password, 12)
        const director = await Director.create({
            name,
            email,
            password: hashedPassword
        })

        res.status(201).json({ message: 'Registration successful' })
    } catch (err) {
        next(err)
    }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body

        const director = await Director.findOne({ email })
        if (!director) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }

        const isMatch = await bcrypt.compare(password, director.password)
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }

        const token = jwt.sign(
            { id: director._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(200).json({ message: 'Login successful', token })
    } catch (err) {
        next(err)
    }
}

module.exports = { register, login }

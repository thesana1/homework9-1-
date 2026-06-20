const { Router } = require('express')
const { register, login } = require('../controllers/auth.controller')
const { validateDirectorBody, validateLoginBody } = require('../middleware/validate')

const router = Router()

router.post('/register', validateDirectorBody, register)
router.post('/login', validateLoginBody, login)

module.exports = router

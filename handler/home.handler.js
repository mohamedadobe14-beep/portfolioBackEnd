const { body } = require('express-validator')

let homeHandler = [
    body("name").
        optional().trim().isString().withMessage("name must be an string"),
    body('title').
        optional().trim().isString().withMessage("title must be string")
]

module.exports = homeHandler
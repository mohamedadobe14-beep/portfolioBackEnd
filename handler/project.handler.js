const { body } = require('express-validator')

let projectHandler =  [
            body("title").
                isString().withMessage("title must be string").
                notEmpty().withMessage("title can not be empty")
            ,body("description").
                isString().withMessage("description must be string").
                notEmpty().withMessage("description can not be empty")
            ,body("tech").
            notEmpty().withMessage("tech can not be empty")
        ];
        
module.exports = projectHandler
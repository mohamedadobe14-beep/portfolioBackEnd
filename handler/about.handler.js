const { body } = require("express-validator");

let aboutHandler = [
  body("bio")
    .optional()
    .trim()
    .isString().withMessage("bio must be string"),
  body("socials.facebook")
    .optional()
    .isString().withMessage("facebook must be string"),

  body("socials.github")
    .optional()
    .isString().withMessage("github must be string"),

  body("socials.linkedin")
    .optional()
    .isString().withMessage("linkedin must be string"),
];

module.exports = aboutHandler
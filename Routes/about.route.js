const express = require('express');
const router = express.Router();
const aboutContrler = require("../controler/about.controler")
const { body } = require('express-validator')
const aboutHandler = require('../handler/about.handler');




router.route('/')
    .get(aboutContrler.getAboutData)
    .put(aboutHandler , aboutContrler.updateAboutData)

module.exports = router
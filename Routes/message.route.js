const express = require('express');
const router = express.Router();
const messageControler = require('../controler/message.controler')

router.route("/")
    .get(messageControler.getAllMessage)
    .post(messageControler.addMessage)

router.route("/:ID")
    .delete(messageControler.deleteMessage)

module.exports = router
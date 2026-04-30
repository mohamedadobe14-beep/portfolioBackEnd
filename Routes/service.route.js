const express = require('express');
const router = express.Router();
const serviceControler = require('../controler/services.controlar')



router.route('/')
    .get(serviceControler.getService)
    .post(serviceControler.addService)

router.route("/:ID")
    .put(serviceControler.updateService)
    .delete(serviceControler.deleteservice)

    module.exports = router
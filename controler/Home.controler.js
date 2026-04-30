const { default: mongoose } = require("mongoose");
const home = require("../models/home.model")
const {validationResult } = require('express-validator');

const getHomeData = async(req , res)=>{
    const homeData = await home.findOne()
    res.json(homeData)
}

const updateHomeData = async (req , res)=>{
 let errs = validationResult(req);

  if (!errs.isEmpty()) {
    return res.status(400).json({ errors: errs.array() });
  }

  try {
    let updatedData = {};


    if (req.body.name !== undefined) {
      updatedData.name = req.body.name;
    }


    if (req.body.title !== undefined) {
      updatedData.title = req.body.title;
    }

    if (req.file) {
      updatedData.imgURL = req.file.filename;
    }

    const updatedHome = await home.findOneAndUpdate(
      {},
      { $set: updatedData },
      {
        new: true,
        upsert: true
      }
    );

    return res.status(200).json(updatedHome);

  } catch (e) {
    return res.status(400).json({
      error: e.message
    });
  }
}

module.exports = {
    getHomeData,
    updateHomeData
}
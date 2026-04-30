let about = require("../models/about.model")
const {validationResult } = require('express-validator');

let getAboutData = async (req , res)=>{
    const aboutData = await about.findOne()
    res.json(aboutData)
}


let updateAboutData = async (req, res) => {
  let errs = validationResult(req);

  if (!errs.isEmpty()) {
    return res.status(400).json({ errors: errs.array() });
  }

  try {
    let updatedData = {};


    if (req.body.bio !== undefined) {
      updatedData.bio = req.body.bio;
    }


    if (req.body.skills !== undefined) {
      updatedData.skills = Array.isArray(req.body.skills)
        ? req.body.skills
        : [req.body.skills];
    }

    if (req.body.facebook !== undefined) {
      updatedData["socials.facebook"] = req.body.facebook;
    }

    if (req.body.github !== undefined) {
      updatedData["socials.github"] = req.body.github;
    }

    if (req.body.linkedin !== undefined) {
      updatedData["socials.linkedin"] = req.body.linkedin;
    }

    const updatedAbout = await about.findOneAndUpdate(
      {},
      { $set: updatedData },
      {
        new: true,
        upsert: true
      }
    );

    return res.status(200).json(updatedAbout);

  } catch (e) {
    return res.status(400).json({
      error: e.message
    });
  }
};

module.exports= {
    getAboutData,
    updateAboutData
}
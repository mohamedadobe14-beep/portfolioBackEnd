let projects = require("../models/projects.model")
const {validationResult } = require('express-validator');



let getAllProjects = async (req , res)=>{
    const allprojects = await projects.find()
    res.json(allprojects)
}

let addProject = async (req , res)=>{
    let errs = validationResult(req)
    if(!errs.isEmpty()){
        return res.status(400).json({ errors: errs.array() });
    }
    try{
    const {title ,description , githubLink } = req.body
    const imageURL = req.file.filename
const techArray = Array.isArray(req.body.tech)
  ? req.body.tech
  : [req.body.tech];
    let newProject = new projects({
        title,
        description,
        tech : techArray,
        imageURL,
        githubLink
    })
    await newProject.save()
    res.status(200).json(newProject)}
    catch(err){
        res.status(400).json({ error: err.message });
    }
}

let updateProject = async (req , res)=>{
  const id = req.params.ID;

  let errs = validationResult(req);
  if (!errs.isEmpty()) {
    return res.status(400).json({ errors: errs.array() });
  }

  try {
    let updatedData = {};

    if (req.body.title !== undefined) {
      updatedData.title = req.body.title;
    }

    if (req.body.description !== undefined) {
      updatedData.description = req.body.description;
    }

    if (req.body.tech !== undefined) {
      updatedData.tech = Array.isArray(req.body.tech)
        ? req.body.tech
        : [req.body.tech];
    }

    if (req.body.githubLink !== undefined) {
      updatedData.githubLink = req.body.githubLink;
    }


    if (req.file) {
      updatedData.imageURL = req.file.filename;
    }

    const updatedProject = await projects.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    return res.status(200).json(updatedProject);

  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
};



let deleteProject = async (req , res)=>{
    const id = req.params.ID
    try{
        const deletedProject = await projects.deleteOne({_id:id})
         return res.status(200).json({msg:"project deleted"})
    }catch(e){
        return res.status(400).json({errors: e})
    }
}


module.exports = {
    getAllProjects, 
    addProject,
    updateProject,
    deleteProject
}
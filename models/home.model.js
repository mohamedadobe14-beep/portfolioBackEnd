const mongoose = require("mongoose");

const homeSchema = new mongoose.Schema({
    name: {type:String , required:[true , "name is required"]},
    title: {type:String , required:[true , "title is required"]},
    imgURL: {type:String},

}) 

module.exports = mongoose.model("home" , homeSchema)
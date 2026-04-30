const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema({
    bio:{type:String , required:[true , "bio is required"]},
    skills:{type:[String] , required:[true , "skils is required"]},
    socials: {
    facebook: String,
    github: String,
    linkedin: String
    }
})

module.exports = mongoose.model("About" , aboutSchema)

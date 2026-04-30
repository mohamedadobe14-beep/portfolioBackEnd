const mongoose = require("mongoose");   

const projectSchema = new mongoose.Schema({
  title: {type:String , required:[true , "title is required" ] },
  description: {type:String , required:[true , "desc is required" ] },
  tech: {type:[String] , required:[true , "tech is required" ] },
  imageURL:{type:String , required:[true , "img is required" ] },
  githubLink : {type:String , required:false}
});

module.exports = mongoose.model("projects", projectSchema);
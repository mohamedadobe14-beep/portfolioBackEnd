const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    name:{type:String , required:[true,"name is required"]},
    email:{type:String , required:[true,"email is required"]},
    message:{type:String , required:[true,"message is required"]}
})

module.exports = mongoose.model("message" , messageSchema)

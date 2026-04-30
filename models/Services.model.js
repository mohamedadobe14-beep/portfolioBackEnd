const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema({
    name:{type:String , required:[true , 'name is required']},
    description:{type:String , required:[true , 'description is required']}
    
})
module.exports = mongoose.model("Service" , serviceSchema)

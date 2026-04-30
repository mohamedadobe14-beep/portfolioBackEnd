const message = require('../models/message.model')


const getAllMessage = async(req , res)=>{
    const allMessage = await message.find()
    res.json(allMessage)
}

const addMessage = async(req,res)=>{
    try {
        let newMessage = new message(req.body)
        await newMessage.save()
        res.status(200).json(newMessage)
    }catch(e){
        res.status(400).json({error:e})
    }
}


const deleteMessage = async(req,res)=>{
    const id = req.params.ID
    try{
        const deletedMessage = await message.deleteOne({_id:id})
        return res.status(200).json({msg:"message deleted"})
    }catch(e){
                return res.status(400).json({error:e})
    }
}

module.exports ={
    getAllMessage,
    addMessage,
    deleteMessage
}
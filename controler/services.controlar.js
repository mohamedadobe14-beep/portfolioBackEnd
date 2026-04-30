const service = require('../models/Services.model')

let getService = async(req,res)=>{
    const services = await service.find()
    res.json(services)
}

let addService = async (req , res)=>{

    try{
        const newService = new service(req.body)
        await newService.save()
        res.status(200).json(newService)
    }catch(e){
        res.status(400).json({error: err.message})
    }
}


let updateService = async (req,res)=>{
    const id = req.params.ID;
    try{
        const updatedService = await service.findByIdAndUpdate( {_id:id} , {$set: req.body} , {new:true} );
        return res.status(201).json({msg:"serviceUpdated"})
    }catch(e){
        return res.status(400).json({msg:e.message})
    }
}

let deleteservice = async (req , res)=>{
    const id = req.params.ID
    try{
        const deletedservice = await service.deleteOne({_id:id})
         return res.status(200).json({msg:"service deleted"})
    }catch(e){
        return res.status(400).json({errors: e})
    }
}

module.exports ={
    getService,
    addService,
    updateService,
    deleteservice
}
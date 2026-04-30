const express = require('express');
const router = express.Router();
const projectControler = require('../controler/project.controler')
const multer  = require('multer')
const { body } = require('express-validator')
const projectHandler = require('../handler/project.handler')

const storage = multer.diskStorage({
    destination(req , file , cb){
        cb(null , 'uploads')
    },
    filename(req , file , cb){
        cb(null , Date.now() + '_' + file.originalname) 
    }
    
})

const fileFilter = (req , file , cb)=>{
        const fileType = file.mimetype.split('/')[0]
        if(fileType === "image"){
            return cb(null , true)
        }else{
            return cb('file must be an image' , false)
        }
    }
const upload = multer({ storage ,
    fileFilter: fileFilter
 })

router.route('/')
    .get(projectControler.getAllProjects)
    .post( upload.single('imageURL')  , projectHandler,  projectControler.addProject )
router.route('/:ID')
    .put( upload.single('imageURL'),projectControler.updateProject)
    .delete(projectControler.deleteProject)
module.exports = router

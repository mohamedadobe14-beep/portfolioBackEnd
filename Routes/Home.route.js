const express = require('express');
const router = express.Router();
const homeControler = require('../controler/Home.controler')
const multer  = require('multer')
const { body } = require('express-validator')
const homeHandler = require('../handler/home.handler')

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

router.route("/")
    .get(homeControler.getHomeData)
    .put(upload.single('imgURL') ,homeHandler , homeControler.updateHomeData)
module.exports = router
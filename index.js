const express = require("express")
const mongoose = require('mongoose')
const projectRoute = require('./Routes/project.Route')
const homeRoute = require('./Routes/Home.route')
const path = require('path')
const aboutRoute = require('./Routes/about.route')
const serviceRoute =require('./Routes/service.route')
const  messageRoute = require('./Routes/message.route')
const url = "mongodb://localhost:27017/portfolio"
const app = express();
const cors = require('cors')
mongoose.connect(url).then(()=>{
    console.log("Connected to MogoDB");
    
}).catch((err)=>{
    console.log(err);
})
app.use(cors())
app.use(express.json())
app.use("/imgs" , express.static(path.join(__dirname  ,"uploads")))
app.use("/api/project",projectRoute)
app.use("/api/home" , homeRoute)
app.use("/api/about", aboutRoute)
app.use("/api/service", serviceRoute)
app.use("/api/message", messageRoute)

const port = 3000
app.listen(port , ()=>{
    console.log(`server is running on port ${port}`);
    
})
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./Routes/router')
require('./Connection/db')

// create a server using express
const realEstateServer = express()
// enable cors in server
realEstateServer.use(cors())
// parse json on server
realEstateServer.use(express.json())
// user router in server app
realEstateServer.use(router)
// handle image from server
realEstateServer.use('/uploads',express.static('./uploads'))
// create port for server to avilable on web
const PORT=3000
realEstateServer.listen(PORT,()=>{
    console.log(`realeastate-server started running at PORT:${PORT}...and waiting for client request`);
    
})

realEstateServer.get('/',(req,res)=>{
    res.status(200).send('<h1>real-Eastate-Server started running successfully</h1>')
})
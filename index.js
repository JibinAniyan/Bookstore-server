//import express,dotenv,cors
//Loads .env file contents into process.env by default
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./routes/routing')


//ctreate sercver using express

const bookstoreServer = express()

//enable cors in express server

bookstoreServer.use(cors())

//add json pars to server

bookstoreServer.use(express.json())

//use router in server

bookstoreServer.use(router)

//create a port where server should listen in web

const PORT = 3000

// server listen in that port

bookstoreServer.listen(PORT,()=>{
    console.log("Bookstore Server Strated... and waiting for Client Request");
    
})

//resolve http get req to localhost:3000 using server

bookstoreServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>Bookstore Server Strated... and waiting for Client Request</h1>`)
})

//register

require('dotenv').config()
const express = require('express')
const app = express()
const PORT = process.env.PORT || 3500
const path = require('path')
const { logger , logfile } = require('./Middlewares/logger')
const { errorhandler } = require('./Middlewares/errorHandler')
const cors = require('cors')
const corsOptions = require('./config/corsOptions')
const cookieParser = require('cookie-parser')
const mongoose = require('mongoose')
const {connectDB} = require('./config/dbconn')

connectDB()

app.use(logger)
app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser())

app.use('/',express.static(path.join(__dirname,'/public')))
app.use('/',require('./routes/root'))
app.use('/users',require('./routes/userRoutes'))

app.all('/{*splat}',(req,res)=>{

    res.status(404)

    if(req.accepts('html')){
        res.sendFile(path.join(__dirname,'views','404.html'))
    }
    else if(req.accepts('json')){
        res.json({
            message : '404 NOT FOUND'
        })
    }else{
        res.type('txt').send('404 NOT FOUND')
    }
})

app.use(errorhandler)

mongoose.connection.once('open',(()=>{
    console.log('MongoDB has been connected ...')
    app.listen(PORT,()=> console.log(`Listening on port ${PORT} ...`))
}))

mongoose.connection.on('error',((err)=>{
    console.log(err)
    logfile(`${err.no}\t${err.code}\t${err.syscall}\t${err.hostname}`,'mongoErrLog.log')
}))

const { format } = require('date-fns')
const { v4 : uuid } = require('uuid')
const fsPromises = require('fs').promises
const path = require('path')

const logfile = async (message,logfileName) => {
    const datetime = format(new Date(),'ddMMyyyy\tHH:mm:ss')
    const logmsg = `${datetime}\t${uuid()}\t${message}\n`
    
        try{
                await fsPromises.mkdir(path.join(__dirname,'..','Logs'),{ recursive : true})
                await fsPromises.appendFile(path.join(__dirname,'..','Logs',logfileName),logmsg)
        }catch(err){
            console.log(err)
        }

}

const logger = (req,res,next) => {
    logfile(`${req.method}\t${req.url}\t${req.headers.origin}`,'reqLog.log')
    console.log(`${req.method}\t${req.path}`)
    next()
}

module.exports = { logfile , logger }
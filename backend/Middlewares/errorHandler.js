const { logfile } = require('./logger')

const errorhandler = (err,req,res,next) => {
    logfile(`${err.name}\t${err.message}\t${req.method}\t${req.url}\t${req.headers.origin}`,'errLog.log')
    console.log(err.stack)
    const status = (res.statusCode === 200) ? 500 : res.statusCode
    res.status(status).json({message : err.message })
}

module.exports = {errorhandler}
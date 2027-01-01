const { allowed } = require('./allowedOrigins')

const corsOptions = {
    origin : (origin,callback) => {
        
        if(allowed.includes(origin) || !origin){
            callback(null,true)
        }
        else{
            callback(new Error("Access Not Allowed"))
        }
    },
    credentials : true,
    optionsSuccessStatus : 200
    
}

module.exports = {corsOptions}
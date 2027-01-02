const mongoose = require('mongoose')

async function connectDB() {

    try{
    await mongoose.connect(process.env.MONGODB_ENV)
    }catch{(err)=> console.log(err)}

}

module.exports = {connectDB}
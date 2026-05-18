import mongoose, { connect } from 'mongoose'
import dotenv from 'dotenv'

const connectDb = async ()=>{
    try{
       await mongoose.connect(process.env.MONGO_URI)
       console.log('Database is connected')
    }
    catch(error){
        console.error("connection to database is failed")

        console.error('error',error)

        process.exit(1)
    }
}

export default connectDb
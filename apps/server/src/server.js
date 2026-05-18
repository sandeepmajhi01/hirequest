import app from './app.js'
import connectDb from './config/db.js';
import User from './modules/users/user.model.js';
import dotenv from 'dotenv';
dotenv.config();

console.log(User)


const PORT = process.env.PORT

// connectDb()

// app.listen(PORT,()=>{
//     console.log(`Server is runnning on port ${PORT}`)
// })

const startServer = async () => {
  try {

    await connectDb();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {

    console.error(error);

    process.exit(1);
  }
};



startServer();
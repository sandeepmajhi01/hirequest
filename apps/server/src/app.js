import express from 'express'
import authRoutes from './modules/auth/auth.routes.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
 

const app = express()

app.use(cors());

app.use(express.json());

app.use(cookieParser());

app.use("/api/v1/auth", authRoutes);


 //test api
// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "API running",
//   });
// })



export default app
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.route.js'
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json({
    // Config
    // the default post request is limit 100KB
    //   {limit: '10mb'}
}))

// // this will allow your server handle larger image without throwing the error
// app.use(express.urlencoded({extended:true, limit: '10mb'}))

app.use(cookieParser());
app.use(cors({
    // origin: [''],
    // credentials: true,
    // methods: ['GET', 'POST', 'DELETE', 'PUT', 'OPTIONS'],
    // allowedHeaders: ['Content-Type']
}))



app.use('/api/auth', authRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
    
})
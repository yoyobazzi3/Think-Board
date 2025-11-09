import express from 'express';
import cors from "cors"
import dotenv from 'dotenv'
import path from "path"

import notesRoutes from './routes/notesRoutes.js'
import { connectDB } from './config/db.js'
import {rateLimiter} from './middleware/rateLimiter.js'

dotenv.config()

const app = express();

const __dirname = path.resolve();

app.use(cors())
//middleware

// middleware
if (process.env.NODE_ENV !== "production") {
    app.use(
      cors({
        origin: "http://localhost:5173",
      })
    );
  }
app.use(express.json()); //this middleware will parse JSON bodies: req.bodies
app.use(rateLimiter);



//our simple custom middleware
// app.use((req,res,next) => {
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
// });

app.use('/api/notes', notesRoutes );

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")));

app.get("*", (req,res) => {
    res.sendFile(path.join(__dirname, "../frontend","dist","index.html"))
});}

const PORT = process.env.PORT || 5001;

//after the database connects we want to listen on the port
connectDB().then(() => {
    app.listen(PORT, () =>{
        console.log('server is listening on PORT: 5001');
    });
})

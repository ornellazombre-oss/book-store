import express from 'express';
import mongoose from 'mongoose';
import routerBook from './routes/book_routes.js';
import routerCategory from './routes/category_routes.js';
import routerLogin from './routes/login_routes.js';
import dotenv from "dotenv";
import cors from "cors";

const app = express()

dotenv.config()
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
}))

app.use(express.json());

app.get("/", (req, resp) =>{
    resp.send("Bienvenue dans mon API")
})

app.use("/api/books", routerBook);
app.use("/api/categories", routerCategory);
app.use("/", routerLogin);

mongoose.connect(process.env.DB_URL)
.then(() =>{
    console.log("DB connecté");
    
    app.listen(process.env.PORT, ()=>{
    console.log("Serveur demarré")
})
}).catch((error) =>{
    console.log("Erreur de MongoDb", error.message)
})


import mongoose from "mongoose"//libreria para conectar mongoose
import dotenv from "dotenv"//libreria para poder llamar mi archivo  .env
import express from "express"//libreria para los servidores
import cors from "cors"//libreria de seguridad para el server


dotenv.config();
moongose.connect(proccess.env.url_bd)
.then(() => console-log("Funciono la base de datos"))
.catch((error) => console-log("No jalo por negro"))
//creando un servidor local
const app =express();
app.use(cors());

app.listen(4000 ()=> console.log("funciona el servidor "))
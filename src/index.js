import express from "express";
import dotenv from "dotenv";
import router from "./routes/grocceryRoutes.js";
import createGRocceryTable from "./data/createGrocceryTable.js";

dotenv.config();

const app = express();

createGRocceryTable();

// Middleware
app.use(express.json());

//Rout with a base bath
app.use("/groccery",router);



const PORT=process.env.PORT || 3000

//Server Running
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})

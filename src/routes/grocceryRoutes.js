import express from "express";

import {addGrocceryItems,getGrocceryItems,deleteGrocceryItems,updateGrocceryItems  
}from "../controllers/grocceryController.js";

const router=express.Router();

router.post("/items",addGrocceryItems);
router.get("/items",getGrocceryItems);
router.delete("/items/:itemid",deleteGrocceryItems);
router.put("/items/:itemid",updateGrocceryItems);

// router.get("/",(req,res)=>{
//     res.send("Hello World");
// });
export default router;
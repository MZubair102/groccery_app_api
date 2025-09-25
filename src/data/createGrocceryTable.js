import pool from "../config/db.js";

const createGRocceryTable=async()=>{
    const query=`
    CREATE TABLE IF NOT EXISTS groccery(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    creates_at TIMESTAMP DEFAULT NOW()
    )
    `
    const client=await pool.connect();
    try{
        await client.query(query);
        console.log("Table Created");
    }catch(err){
        console.error("Error Created : ",err);
        throw err;
    }finally{
        client.release();
        }
}
export default createGRocceryTable;
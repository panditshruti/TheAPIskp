import expres from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/db/dbConnection.js";
import user from "./src/routes/user.routes.js";


dotenv.config({ path: "./.env" });

const app = expres();
const port = 5000;

app.use(cors({origin: "*",methods:["GET","POST"]}));
app.use(
  expres.json({
    verify : (req ,  res, buf) =>{
      req.rawBody = buf;  // buffer
    },

  })
);



app.use("/auth",user);





connectDB()
.then(()=>{
app.listen(port,() =>  
  console.log("Server is working on 5000"));
})
.catch((DB_ERROR)=>

console.log("Mongoose db connection error"));






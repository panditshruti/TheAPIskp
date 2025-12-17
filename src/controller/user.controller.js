import {asyncHandler } from  "../utils/asyncHandler.js";
import mongoose from "mongoose";
 import { User} from "../model/User.model.js";





export const printss = asyncHandler(async (req, res) => {
  res.send("Hello World");
});


 export const registerUser = asyncHandler(async(req,res)=>{
    const {name , email, password} = req.body;
    await User.create(User({name , email, password }));
     
    res.send(" User register succesfully ")

 })

 
 export const loginUser = asyncHandler(async(req,res)=>{asyncHandler
    const {name , email, password} = req.body;l̥
    await User.create(User({name , email, password }));
     

 })

  export const logoutUser = asyncHandler(async(req,res)=>{
    const {name , email, password} = req.body;
    await User.create(User({name , email, password }));
     

 })

 

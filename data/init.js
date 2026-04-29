import mongoose from "mongoose";
import CrimeData from "../models/crimeData.js";
import { crimeData } from "./index.js";
import dotenv from "dotenv";
dotenv.config();


mongoose.set("strictQuery", true);

main().then((result)=>{
    console.log("connect to mongodb "+result);
})
.catch(err=>{
    console.log(err);
})
async function main(){

    let url="mongodb://localhost:27017/new2";
    // let url=process.env.MONGO_URL;
    await mongoose.connect(url);

}

const initDB= async()=>{
    try{
       await CrimeData.deleteMany({});
    await CrimeData.insertMany(crimeData);
    console.log("DB Initialized");

    }catch(err){
  console.log(err);
    }
}
initDB();
import mongoose from 'mongoose'

export const connectDB = (url)=>{
    mongoose
    .connect(url)
    .then(()=>{
        console.log(`✅mongodb connected sucessfully `);        
    })
    .catch((error)=>{
        console.error("❌mongodb conection failed", error);        
    })
}
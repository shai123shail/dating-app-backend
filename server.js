require('dotenv').config();

const express=require("express")

const app=express()

app.use((req,resp) => {

   // console.log("welcome.......")
    resp.send("I'm server....")
})

app.listen(process.env.PORT,()=>{
    console.log("server listining......")
})
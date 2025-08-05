const express=require("express")
const dotenv=require("dotenv")
const axios =require("axios")
const app= express()
dotenv.config()

let port=5000
let urlToCallPharmacy=`http://${process.env.PHARMACY_SERVICE}:5002`
let urlToCallAppointment=`http://${process.env.APPOINTMENT_SERVICE}:5001`
console.log("urlToCallAppointment",urlToCallAppointment)
console.log("urlToCallPharmacy",urlToCallPharmacy)
app.post("/checkConnectionPharmacy",async(req,res)=>{
    try{
        let pharmacyResponse= await axios.get(urlToCallPharmacy)
        res.send({message:pharmacyResponse.data})
    }catch(err){
        res.status(500).send({message:"something went wrong in pharmacyResponse"})
    }
})

app.post("/checkConnectionAppointment",async(req,res)=>{
    try{
        let appointmentResponse= await axios.get(urlToCallAppointment)
        res.send({message:appointmentResponse.data})
    }catch(err){
        res.status(500).send({message:"something went wrong in appointmentResponse"})
    }
})

app.get("/",(req,res)=>{
    res.send({message:"Hello user"})
})
app.listen(port,()=>{
    console.log("server is running at 5000")
})
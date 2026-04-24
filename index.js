import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import mongoose from "mongoose";
import { doctors,patients,patientsymps,reports,doctorreports } from "./schema.js";

const app=express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.urlencoded({extended:true}));
await mongoose.connect("mongodb://localhost:27017/OnlineConsultancy");
app.get("/",async (req,res)=>{
 res.send(await doctors.find());
})
app.post("/doctorsregistration",async (req,res)=>{
 await doctors.create({
  name:req.body.name,
  username:req.body.username,
  email:req.body.email,
  password:req.body.password
    })
    res.json(true);
});
app.post("/patientsregistration",async (req,res)=>{
 await patients.create({
  name:req.body.name,
  username:req.body.username,
  email:req.body.email,
  password:req.body.password
    })
    res.json(true);
});

app.post("/doctorslogin",async (req,res)=>{
    console.log(req.body);
 let data=await doctors.findOne({username:req.body.username});
 if(! data){
    res.json("No User Found")
 }
 let OgPassword=await doctors.findOne({username:req.body.username});
 console.log(OgPassword.password,req.body.password);
 if(OgPassword.password === req.body.password ){
   res.json(true);
 }
 else{
    res.json(false);
 }
});
app.post("/patientslogin",async (req,res)=>{
    console.log(req.body);
 let data=await patients.findOne({username:req.body.username});
 if(! data){
    res.json("No User Found")
 }
 let OgPassword=await patients.findOne({username:req.body.username});
 console.log(OgPassword.password,req.body.password);
 if(OgPassword.password === req.body.password ){
   res.json(true);
 }
 else{
    res.json(false);
 }
});
app.post("/patientsymps",async (req,res)=>{
   await patientsymps.create({
      patient:req.body.patient,
      complaint:req.body.complaint,
      desc:req.body.desc,
      sev:req.body.sev,
      duration:req.body.duration,
      date:new Date().getDate() +"-" +new Date().getMonth()+"-" +new Date().getFullYear() 
   })
   res.json(true);
});
app.post("/patientreport",async (req,res)=>{
   res.json(await patientsymps.find({patient:req.body.username}));
});
app.get("/getreports",async (req,res)=>{
   res.json(await patientsymps.find());
});
app.post("/postprescription",async (req,res)=>{
   console.log(req.body);
   const{object1,object2,doctor}=req.body;
   console.log("Tanuja Naidu");
   await patientsymps.deleteOne({patient:object1.patient,complaint:object1.complaint,date:object1.date});
   await doctorreports.create({name:doctor.doctor_name});
   await reports.create({
      patient:object1.patient,
      complaint:object1.complaint,
      desc:object1.desc,
      duration:object1.duration,
      date:object1.date,
      pres:{
         doctor_name:doctor.doctor_name,
         diagnosis:object2.diagnosis,
         medications:object2.medications,
         advice:object2.advice,
         rec:object2.rec
      }
   });
   res.json(true);
});
app.post("/sendReports",async (req,res)=>{
   res.json(await reports.find({patient:req.body.username}));
  
});
app.post("/doctorReports",async (req,res)=>{
   res.json(await doctorreports.find({name:req.body.username}));
})
app.listen(5000,()=>{
    console.log("Running at port 5000");
});
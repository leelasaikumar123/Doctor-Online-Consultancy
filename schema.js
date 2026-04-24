import mongoose from "mongoose";
const doctorSchema=mongoose.Schema({
    name:String,
    username:String,
    email:String,
    password:String
});
export const doctors=mongoose.model("Doctor",doctorSchema);


const patientSchema=mongoose.Schema({
    name:String,
    username:String,
    email:String,
    password:String
});
export const patients=mongoose.model("Patient",doctorSchema);
const patientSympSchema=mongoose.Schema({
    patient:String,
    complaint:String,
    desc:String,
    sev:String,
    duration:String,
    date:String,
});
export const patientsymps=mongoose.model("PatientSymps",patientSympSchema);

const reportSchema=mongoose.Schema({
    patient:String,
    complaint:String,
    desc:String,
    duration:String,
    date:String,
    pres:{
        doctor_name:String,
        diagnosis:String,
        medications:String,
        advice:String,
        rec:String
    }
});
export const reports=mongoose.model("Report",reportSchema);

const doctorreportschema=mongoose.Schema({name:String});
export const doctorreports=mongoose.model("DoctorReport",doctorreportschema);

import { useContext } from "react";
import { userContext } from "./App"
import { useNavigate } from "react-router-dom";
import PatientNav from "./PatientNav";
import { useState,useEffect } from "react";
import "./patientui.css"
import Report from "./Report";
import Pres from "./Pres";
export default function PatientUI(){
    const[prescriptions,setPrescriptions]=useState([]);
    const[reports,setReports]=useState([]);
    const {user}=useContext(userContext);
    const navigate=useNavigate();
    useEffect(()=>{
        async function getData() {
            let obj={
                username:user
            };
           let res=await fetch("http://localhost:5000/patientreport",{method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(obj)
           });
           let data=await res.json();
      setPrescriptions(data);
         let res1=await fetch("http://localhost:5000/sendReports",{method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(obj)
           });
           let data1=await res1.json();
      setReports(data1);
       console.log(data1);
        }
        getData();
    },[]);
    return(
        <div className="main">
        <PatientNav />
        <div className="sec">
            <div className="sec1">
                 <h1>My Health Dashboard</h1>
                 <p>Track your symptoms and prescriptions</p>
            </div>
            <div className="sec2">
              <button onClick={()=>{
                navigate("/form1")
              }}>+ Submit symptoms</button>
            </div>
        </div>
        <div className="history">
            <div>
               <h1>📋</h1>
               <h1>{prescriptions.length+reports.length}</h1>
               <p>Total Reports</p>
            </div>
            <div>
                 <h1>⏳ </h1>
                <h1>{prescriptions.length}</h1>
                <p>Awaiting Review</p>
            </div>
            <div>
                <h1>✅</h1>
                <h1>{reports.length}</h1>
                <p>Prescriptions</p>
            </div>
        </div>
        <div className="report">
            <h1>My Symptom Reports</h1>
            <hr />
            <div className="report-con">
             {
                reports.map(ele=><Pres obj={ele} />) 
             }
               {
                prescriptions.map(ele=><Report obj={ele}/> )
               }
            </div>
        </div>
        </div>

    )
}
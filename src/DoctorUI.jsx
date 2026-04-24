import { useContext } from "react";
import { userContext } from "./App";
import { useEffect,useState } from "react";
import DoctorNav from "./DoctorNav";
import { useNavigate } from "react-router-dom";
import Report from "./Report2";
export default function DoctorUI(){
    const {user}=useContext(userContext);
    const navigate=useNavigate();
 const[reports,setReports]=useState([]);
 const[no,setNo]=useState([]);
 useEffect(()=>{
    async function getData() {
                    let obj={
                username:user
            };
       let res=await fetch("http://localhost:5000/getreports");
       let data=await res.json();
       console.log(data); 
       setReports(data);
    
             let res1=await fetch("http://localhost:5000/doctorReports",{method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(obj)
           });
           let data1=await res1.json();
      setNo(data1);
       console.log(data1);
        }
    getData();
          
 },[]);
    return(
<div className="main">
    <DoctorNav />
           <div className="sec">
            <div className="sec1">
                 <h1>Doctor Dashboard</h1>
                 <p>General Physician · Review patient symptoms and issue prescriptions</p>
            </div>
            
        </div>
        <div className="history">
            <div>
               <h1>⏳</h1>
               <h1>{reports.length}</h1>
               <p>Pending Reviews</p>
            </div>
            <div>
                 <h1>✅ </h1>
                <h1>{no.length}</h1>
                <p>Reviewed</p>
            </div>
            <div>
                <h1>🔴</h1>
                <h1>{reports.filter(obj => obj.sev === "Severe").length}</h1>
                <p>Severe Cases</p>
            </div>
        </div>
                <div className="report">
                    <h1>⏳ Pending Patient Reviews</h1>
                    <hr />
                    <div className="report-con">  
                      {
                       reports.map(ele=><Report obj={ele}/> )
                       }                                  
                    </div>
                </div>
</div>
    )
}
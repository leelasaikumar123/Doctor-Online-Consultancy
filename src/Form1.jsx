import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { userContext } from "./App";
import "./form1.css";
function Form1(){
    const {user}=useContext(userContext);          
    const navigate=useNavigate();
    const[complaint1,setComplaint]=useState("");
    const[desc1,setDesc]=useState("");            
    const [sev1,setSev]=useState("");
    const [duration1,setDuration]=useState("");
   return(<div className="symp">
    <p onClick={()=>{navigate("/patientui")}}>bact to Dashboard</p>
    <h1>Submit Symptoms</h1>
    <p>Describe what you're experiencing and a doctor will review your case</p>
    <form onSubmit={async (e)=>{
      e.preventDefault();
      let obj={
        patient:user,
        complaint:complaint1,
        desc:desc1,
        sev:sev1,
        duration:duration1
      }
     let res=await fetch("http://localhost:5000/patientsymps",{method:"POST",
        headers :{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
     });
     let data=await res.json();
     if(data){
        navigate("/patientui");
     }
    }}>
        <label htmlFor="complaint">Chief Complaint *</label>
        <input type="text" name="complaint" id="complaint" required placeholder="e.g. Persistant Headace with nausea" value={complaint1} onChange={e=>setComplaint(e.target.value)}/>
        <label htmlFor="desc">Detailed Description *</label>
       <textarea name="desc" id="desc" placeholder="enter your age .. Desc when it is started what are symptoms" required value={desc1} onChange={e=>setDesc(e.target.value)}/>
       <label htmlFor="sev">Severity *</label>
       <input type="text" id="sev" name="sev" placeholder="Mild/Moderate/Severe" value={sev1} onChange={e=>setSev(e.target.value)}/>
       <label htmlFor="duration">Duration</label>
       <input type="text" placeholder="e.g. 3 days,1 week" id="duration" value={duration1} onChange={e=>setDuration(e.target.value)}/>
       <hr />
       <button onClick={()=>{
        navigate("/patientui");
       }}>Cancel</button>
       <input type="submit" value={"Submit For Review"}/>
    </form>
    <span>🔒 Your information is private and only visible to your reviewing doctor.</span>
   </div>)
}
export default Form1;
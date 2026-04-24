import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useContext } from "react";
import { userContext } from "./App";
import "./pres.css"
export default function Prescription() {
  const location = useLocation();
  const obj = location.state;
  
  const {user}=useContext(userContext);
const[diagnosis1,setDiagnosis]=useState("");
const [medications1,setMedications]=useState("");
const [advice1,setAdvice]=useState("");
const [rec1,setRec]=useState("");
  console.log(obj);
const navigate=useNavigate();
  return (
    <div className="tanu1">
    <p>← Back to Dashboard</p>
      <h1>Patient Symptom Review</h1>
      <div className="tanu2">
        <div className="tanu3">
          <h3>Patient Report</h3>
          <hr />
          <h1>{obj.patient}</h1>
          <p>Patient</p>
          <hr />
          <h2>Chief Complaint</h2>
          <h4>{obj.complaint}</h4>
          <h2>Description</h2>
          <h4>{obj.desc}</h4>
          <h2>Duration</h2>
         <h4>{obj.duration}</h4>
         <h2>Submitted</h2>
         <h4>{obj.date}</h4>
        </div>
        <div className="tanu4">
         <h1>✍️ Write Prescription</h1>
         <hr />
          <form onSubmit={async (e)=>{
            e.preventDefault();
            let object={
                 object1:obj,
                 object2:{
                  diagnosis:diagnosis1,
                  medications:medications1,
                  advice:advice1,
                  rec:rec1
                 },
                 doctor:{
                  doctor_name:user
                 }
            }
            let res=await fetch("http://localhost:5000/postprescription",{method:"POST",
              headers:{
                "Content-Type":"application/json"
              },
              body:JSON.stringify(object)
            });
            let data=await res.json();
          navigate("/doctorui");
          }}>
            <label htmlFor="diagnosis">Diagnosis *</label>
            <input type="text" id="diagnosis" name="diagnosis" placeholder="e.g. Tension With Headace with photophobia" required
            onChange={e=>setDiagnosis(e.target.value)} value={diagnosis1}/>
            <label htmlFor="medications">Prescribed Medications *</label>
            <textarea name="medications" id="medications" placeholder="e.g.
Paracetamol 500mg — twice daily after meals
Ibuprofen 400mg — as needed
Vitamin B complex — once daily" required onChange={e=>setMedications(e.target.value)} value={medications1}/>
<label htmlFor="advice">Instructions & Advice</label>
<input type="text" id="advice" placeholder="Rest Recommendations
 dietary advice,what to avoid" name="advice" onChange={e=>setAdvice(e.target.value)} value={advice1}/>
 <label htmlFor="rec">Follow-up Recommendation</label>
 <input type="text" id="rec" name="rec" placeholder="e.g. Return in 7 Days if symptoms persist"
  onChange={e=>setRec(e.target.value)} value={rec1} />
 <input type="submit" value={ "Issue Prescription"} />
          </form>
        </div>
      </div>
    </div>
  );
}
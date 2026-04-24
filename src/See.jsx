import { useLocation } from "react-router-dom";
import "./see.css";
export default function See(){
    const location=useLocation();
    const pres=location.state;
    console.log(pres);
    return (
       <div className="one">
        <div className="two">
    <h3>Prescribing Doctor</h3>
  <h1>{pres.doctor_name}</h1>
  <h5>General Physician</h5>
        </div>
        <div className="three">
  <h3>Chief Complaint</h3>
  <h1>{pres.diagnosis}</h1>
  <h4>{pres.advice}</h4>
  <p>{pres.rec}</p>
  <h4>Prescribed Medications</h4>
  <h1>{pres.medications}</h1>
        </div>
       </div>
    )
}
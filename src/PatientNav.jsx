import { useContext } from "react";
import { userContext } from "./App"
import { useNavigate } from "react-router-dom";
import "./patientnav.css"
export default function PatientNav(){
   const navigate=useNavigate();
    const {user}=useContext(userContext);
  return (
    <div className="nav-bar">
        <div className="nav1">
         <h1 className="nav1-logo">🏥</h1>
         <h1>Tanu Medicare</h1>
        </div>
        <div className="nav2">
          <h1 className="nav2-logo">🧑</h1>
          <h1>{user}</h1>
          <button onClick={()=>{
                navigate("/form1")
              }}>new Report +</button>
          <button onClick={()=>{
            navigate("/patientLogin");
          }}>Log Out</button>
        </div>
    </div>
  )
};
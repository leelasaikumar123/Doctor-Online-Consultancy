import { useContext } from "react";
import { userContext } from "./App"
import { useNavigate } from "react-router-dom";
import "./patientnav.css"
export default function DoctorNav(){
   const navigate=useNavigate();
    const {user}=useContext(userContext);
  return (
    <div className="nav-bar">
        <div className="nav1">
         <h1 className="nav1-logo">🏥</h1>
         <h1>Tanu Medicare</h1>
        </div>
        <div className="nav2">
          <h1 className="nav2-logo">👨‍⚕️ {user}</h1>
          <button onClick={()=>{
            navigate("/patientLogin");
          }}>Log Out</button>
        </div>
    </div>
  )
};
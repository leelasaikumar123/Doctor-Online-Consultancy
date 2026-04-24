import {BrowserRouter,Route,Routes} from "react-router-dom";
import { useState } from "react";
import { createContext } from "react";
import Login from "./Login";
import Login2 from "./Login2";
import DoctorRegister from "./DoctorRegister";
import PatientRegister from "./PatientRegister";
import DoctorUI from "./DoctorUI";
import PatientUI from "./PatientUI";
import Form1 from "./Form1";
import Prescription from "./Prescription";
import See from "./See";
export const userContext=createContext();
export default function App(){
  const [user,setUser]=useState();
  function getUser(username){
    setUser(username);
  }
  return (
   <userContext.Provider value={{user,getUser}} >
   <BrowserRouter>
   <Routes>
  <Route path="/" element={<Login />}/>
  <Route path="/patientLogin" element={<Login2 />} />
  <Route  path="/doctorregister" element={<DoctorRegister />} />
  <Route path="/patientregister" element={<PatientRegister />}/>
  <Route path="/doctorui" element={<DoctorUI/>}/>
  <Route path="/patientui" element={<PatientUI />} />
  <Route path="/form1" element={<Form1 />} />
 <Route path="/prescription" element={<Prescription />} />
 <Route path="/see" element={<See />} />
   </Routes>
   </BrowserRouter>
   </userContext.Provider>
  )
}
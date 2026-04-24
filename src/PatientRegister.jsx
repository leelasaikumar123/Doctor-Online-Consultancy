import { useState } from "react";
import "./doctorregister.css";
import { useNavigate } from "react-router-dom";
export default function PatientRegister(){
    const naviage=useNavigate();
   const [username1,setUser]=useState("");
   const [name1,setName]=useState("");
   const [email1,setEmail]=useState("");
   const [password1,setPassword]=useState("");
          return ( <div className="dr-bg-box">
        <div className="dr-left-box">
            <div className="dr-left-content">
                 <div className="dr-logo-icon">
                    <h1 className="logo-container">🏥</h1>
                    <h1>Tanu Medicare</h1>
                 </div>
                 <h1>Your Health,</h1>
                 <span>Connected.</span>
                 <p>A secure portal where patients share symptoms and <br /> doctors issue expert prescriptions — all in one place.</p>
            </div>
        </div>
        <div className="dr-right-box">
            <h1>Create Account</h1>
            <p>Fill in your details to get started</p>
              <label htmlFor="name">Full Name</label>
              <input type="text" name="name" id="name" placeholder="enter your name" value={name1} required onChange={event=>setName(event.target.value)}/>
             <label htmlFor="username">User Name</label>
              <input type="text" name="username" id="username" placeholder="enter your username" required value={username1} onChange={event=>setUser(event.target.value)}/>
                 <label htmlFor="email">Email</label>
              <input type="email" name="email" id="email" placeholder="your@gmail.com" required value={email1} onChange={event=>setEmail(event.target.value)} />
                  <label htmlFor="password">Password</label>
              <input type="password" name="password" id="password" placeholder="set Your Password" required value={password1} onChange={event=>setPassword(event.target.value)}/>
              <input type="button" value="Register" onClick={async ()=>{
               
                let obj={
                    name:name1,
                    username:username1,
                    email:email1,
                    password:password1
                }
                let res=await fetch("http://localhost:5000/patientsregistration",{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(obj)
                })
                
                setName("");
                setUser("");
                setEmail("");
                setPassword("");
                let data=await res.json();
                if(data){
                    naviage("/patientLogin");
                }
            }} />
            
        </div>
        </div>)
    
}
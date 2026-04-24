import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css"
import { userContext } from "./App";
import { useContext } from "react";
export default function Login(){
const [username1,setUser]=useState("");
const [password1,setPassword]=useState("");
const {getUser}=useContext(userContext);
const navigate=useNavigate();
return (
    <div className="bg-box">
        <div className="sm-box">
            <div className="sm1-box">
                 <div className="logo">
                    <h1 className="logo-container">🏥</h1>
                    <h1>Tanu Medicare</h1>
                 </div>
                 <h1>Your Health,</h1>
                 <span>Connected.</span>
                 <p>A secure portal where patients share symptoms and <br /> doctors issue expert prescriptions — all in one place.</p>
            </div>
        </div>
        <div className="sm-box1">
           <h2>Welcome Back</h2>
           <p>Sign in to your account to continue</p>
           <div className="users">
            <h1 className="doctor" onClick={()=>{
                navigate("/");
            }}>👨‍⚕️</h1>
            <h1 onClick={()=>{
                navigate("/patientLogin")
            }}>🧑</h1>
           </div>
           <form onSubmit={async (e)=>{
            e.preventDefault();
            let obj={
                username:username1,
                password:password1}
             setUser("");
            setPassword("");
            getUser(username1);
            let res=await fetch("http://localhost:5000/doctorslogin",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(obj)
            })
            let data=await res.json();
            if(data===true){
                navigate("/doctorui");
            }
           }}>
            <label htmlFor="username">Enter username</label>
            <input type="text" name="username" id="username" placeholder="username" value={username1} required onChange={e=>setUser(e.target.value)}/>
            <br />
              <label htmlFor="password">Enter Password</label>
            <input type="password" name="password" value={password1} id="password" placeholder="......." required onChange={e=>setPassword(e.target.value)}/>
            <br />
            <input type="submit"  />
           </form>
           <h3>Don't have an account?<span onClick={()=>{
            navigate("/doctorregister")
           }}>Register</span></h3>
        </div>
    </div>
)
}
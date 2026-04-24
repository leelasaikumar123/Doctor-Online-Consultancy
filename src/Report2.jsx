import { useNavigate } from "react-router-dom";
export default function Report({obj}){
  const navigate=useNavigate();
    let a=(obj.sev==="Severe")?{backgroundColor:"red",color:"red"}:{backgroundColor:"green",color:"green"};
    return (
        <div>
            <h1 >{obj.complaint}</h1>
            <p>{obj.desc}</p>
            <p>Duration : {obj.duration} . {obj.date}</p>
            <span style={a}>{obj.sev}</span>
           <button
style={{
    backgroundColor: "#0d9488",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: "12px",
    width:"200px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  }}
  onClick={()=>{
   navigate("/prescription", { state: obj });
  }}
>
  Review & Prescribe →
</button>
        </div>
    )
};
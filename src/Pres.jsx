import { useNavigate} from "react-router-dom";
export default function Pres({obj}){
  const navigate=useNavigate();
    let a=(obj.sev==="Severe")?{backgroundColor:"red",color:"red"}:{backgroundColor:"green",color:"green"};
    return (
        <div>
            <h1 >{obj.complaint}</h1>
            <p>{obj.desc}</p>
            <p>Duration : {obj.duration} . {obj.date}</p>
            <span style={{backgroundColor:"green", color:"white"}}>Reviewed</span>
            <span style={{backgroundColor:"#0ec4ac"}} onClick={()=>{
                navigate("/see",{state:obj.pres});
            }}>See the Report</span>
        </div>)
}
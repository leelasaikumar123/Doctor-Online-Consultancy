export default function Report({obj}){
    let a=(obj.sev==="Severe")?{backgroundColor:"red",color:"red"}:{backgroundColor:"green",color:"green"};
    return (
        <div>
            <h1 >{obj.complaint}</h1>
            <p>{obj.desc}</p>
            <p>Duration : {obj.duration} . {obj.date}</p>
            <span>Pending</span>
            <span style={a}>{obj.sev}</span>
        </div>
    )
}
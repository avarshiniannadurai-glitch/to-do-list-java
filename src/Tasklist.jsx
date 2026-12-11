import {useState } from "react"
import Tasks from "./Tasks";

function Tasklist()
{
    let [varsha,setbackground]=useState([]);
    function addtask(a)
    (
        let newtask=(
            name:v,
            id:Date.now()
        );
        setbackground([.....varsha,newtask]);

    )
    let show=varsha.map((v))=><Tasks name=[v,name] id={v.id}/>)
    return(
        <>
        <div ClassName="inputbox">
             <input type="text" id="input"/>
             <button onClick={addtask(document.getElementryById("input").value)}></button>
        </>
    
    );
}


export default Tasklist;
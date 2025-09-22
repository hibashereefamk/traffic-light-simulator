import React,{useState} from 'react'

function Counter() {
    const [count,setCount]=useState(0);
    const addcount=()=>{
        setCount(count+1);
    }
  return (
    <div>
        <h1> Counter:{count}</h1>
        <button onClick={addcount}>add</button>
        </div>
  )
}

export default Counter
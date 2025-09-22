
import { useEffect, useState } from "react";
import './app.css'


function App() {
  const [count,setCount]=useState(0);
  useEffect(()=>{
    
   const changethemecolor=setInterval(()=>{
   
    setCount(prev=>(prev+1)%3)
     console.log("tick");
 
   },1000)
   return () => clearInterval(changethemecolor);
  },[])
  return (
    <div style={{display:'flex',flexDirection:"column",alignItems:'center',justifyContent:"center", height:'100vh'}}>
      <div style={{border:'1px solid black',padding:"8px",borderRadius:"5px",backgroundColor:"black"}}>
        <div className='signal-theme' style={{backgroundColor:count==0?'red':'gray'}}></div>
        <div className='signal-theme' style={{backgroundColor:count==1?'yellow':'gray'}}></div>
        <div className='signal-theme' style={{backgroundColor:count==2?'green':'gray'}}></div>
        
      </div>
      <div style={{backgroundColor:"black",width:'8px',height:"400px"}}></div>
    </div>
  )
}

export default App


import React,{useState}from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
export default function Form(){
    const [input, setInputs]=useState({name:"",email:"",password:""});
    //Handle Input using Two way Binding 
    const handleInput =(e)=>{
        
        setInputs(prevState=>({

            ...prevState,
            [e.target.name]:[e.target.value],
        })
     )}
      let changeFormData = (event)=>{    
        let {name,value} = event.target
        setProduct({...product,[name]:value})
    }
     const handleSubmit = (e)=>{
        e.preventDefault();
        console.log("Hai")
        console.log(input)
     }
    return(
        <>
        <form onSubmit={handleSubmit}>
        <TextField name="name" value={input.name} onChange={handleInput} type="text" placeholder="Enter Name" variant="outlined" sx={{margin:"20px"}} label="name"/><br></br>
        <TextField name="email" value={input.email} onChange={handleInput} type="email" placeholder="Enter a Gmail" variant="outlined" sx={{margin:"20px"}} label="gmail"/><br/>
        <TextField name="password" value={input.password} onChange={handleInput} type="password" placeholder="Enter a Password" variant="outlined" sx={{margin:"20px"}} label="password"/><br/>
        <Button variant="outlined" onClick={handleSubmit}>Submit</Button>
        </form>
        </>
    )
}

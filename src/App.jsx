import * as React from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import IconButton from '@mui/material/IconButton';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import AlarmIcon from "@mui/icons-material/Alarm";
import FingerPrint from '@mui/icons-material/Fingerprint';
import TextField from '@mui/material/TextField';
import Text from "./Form.jsx";
export default function App(){
  return(
    <Stack spacing={2} direction="row">
      <Button variant='text'>Text</Button>
      <Button variant='outlined'>Outlined</Button>
      <Button variant='contained'>Contained</Button>
      <Button onClick={()=>{
      alert("ClickedButton");
     }}> Click </Button>
     <Button variant='contained' color="success">Sucess</Button>
     <Button variant='contained' color="error" onClick={()=>{
      alert("Error Message")
     }}>error</Button>
    </Stack>
  );
}
export function HandlingButton(){
  return (
    <>
    <div>
     <Button onClick={()=>{
      alert("ClickedButton");
     }}> Click </Button>
     <TextField variant="outlined" id="outlined-basic" label="name"></TextField>
      <TextField variant="filled" id="filled-basic" label="name"></TextField>
       <TextField variant="standard" id="standard-basic" label="name"></TextField>
    </div>
    <div >
      <TextField required id="outlined-required" label="Required*" defaultValue="Hello World"/>
      <br/>
      <TextField required id="outlined-disabled" label="Disabled" defaultValue="Hello World"/>
      <TextField id="outlined-password-input" label="password" type="password" autoComplete='current-password'/>
    </div>
</>
  )
}

export function Hao(){
  return(
    <>
    <Stack spacing={2} direction="row">
    <Button variant='contained' color='secondary' size='large'>Contained</Button>
    <Button variant='contained' color='inherit' size='medium'>Contained</Button>
    <Button variant='contained' color='primary' size='small'>Contained</Button>
    <Button variant="contained" color="error"   startIcon={<DeleteIcon/>}>Delete</Button>
     <Button variant="outlined" startIcon={<SendIcon/>} onClick={()=>{
      alert("Succesfully Sent")
     }}>Send</Button>
     <br></br>
     <IconButton aria-label='delete'><DeleteIcon/></IconButton>
     <IconButton arial-label="delete" disabled><DeleteIcon/></IconButton>
     <IconButton arial-label="add to shooping cart"><AddShoppingCartIcon/></IconButton>
     <IconButton arial-label="add alerm" ><AlarmIcon/></IconButton>
      <IconButton arial-label="finger print" color="primary" ><FingerPrint/></IconButton>
      <IconButton arial-label="finger Print" color="secondary" ><FingerPrint/></IconButton><br></br>
      
    </Stack>
   <Text></Text>
   </>
  )
  
}

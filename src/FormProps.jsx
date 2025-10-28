import TextField from "@mui/material/TextField"
import Stack from "@mui/material/Stack"
import Box from "@mui/material/Box"
import MenuItem from "@mui/material/MenuItem";
export default function Form(){
    const currencies = [
  {
    value: 'USD',
    label: '$',
  },{
    value: 'EUR',
    label: '€',
  },{
    value: 'BTC',
    label: '฿',
  },{
    value: 'JPY',
    label: '¥',
  },
];
    return(
         <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
       >
        <div>
         <TextField required id="outlined-required" label="required" defaultValue="Hello World"/>
         <TextField disabled id="outlined-disabled" label="Disabled" defaultValue="Hello World"/>
        <br/>
         <TextField id="outlined-password-input" type="password" autoComplete="current-password" label="password"/>
        <TextField id="standard-read-only-input" label="Read Only" defaultValue="Hello World" variant="outlined" slotProps={{input:{readOnly:true},}}/>
        <br/>
        <TextField id="outlined-search-input" label="Search Field" type="search"/>
        <TextField id="outlined-helper-text" label="Helper Text"
          defaultValue="Default Value"
          helperText="Some important text"/>
             <TextField
          id="outlined-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
        >
          {currencies.map((e) => (
            <MenuItem key={e.value} value={e.value}>
              {e.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField id="outlined-select-currency" select label="Select" defaultValue="EUR" helperText="Please Select Your Currency">
           {currencies.map((option)=>(
            <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>

          )
        )}
        </TextField>
        </div>
        </Box>
    )
}
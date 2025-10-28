import AppBar from "@mui/material/AppBar"
import IconButton from "@mui/material/IconButton"
import Menu from "@mui/material/Menu"
import Toolbar from "@mui/material/Toolbar"
//import MenuIcon from "@mui/icons-material/Menu"
import MenuIcon from '@mui/icons-material/Menu';
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
export default function App()
{
   return(
       <AppBar postion="static">
          <Toolbar>
            <IconButton size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}>
               <MenuIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{flexGrow:1}}>News</Typography>
            <Button color="inherit">Login</Button>
          </Toolbar>
       </AppBar>
   ) 
}
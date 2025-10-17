import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";
import Login from "./Login.jsx";

const darkOlive = "#556B2F"; // Dark background
const paleGreen = "#C8D9B0"; // Text and button accent

const Navbar = () => {
  const [anchorE1, setAnchorE1] = React.useState(null);
  const open = Boolean(anchorE1);
  const navigate = useNavigate();
  //-----Handlers----
  const handleMenuOpen = (event)=>{
    setAnchorE1(event.currentTarget);
  }
  const handleMenuClose = ()=>{
    setAnchorE1(null);
  }
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: darkOlive,
        width: "100vw", // ensures full viewport width
        left: 0,
        right: 0,
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: { xs: 2, sm: 4, md: 6 }, // responsive side padding
          width: "100%",
        }}
      >
        {/* Left: Logo or App Name */}
        <Typography
          variant="h6"
          sx={{ color: paleGreen, fontWeight: "bold", cursor: "pointer" }}
        >
          LocalHelp
        </Typography>

        {/* Right: Navigation Links */}
        <Box sx={{ display: "flex", gap: { xs: 1, sm: 2, md: 3 } }}>
          <Button sx={{ color: "white" }}>Home</Button>
          <Button sx={{ color: "white" }}>About</Button>
          <Button sx={{ color: "white" }}>Services</Button>
          <Button sx={{ color: "white" }}>Contact</Button>
          <IconButton
          onClick={handleMenuOpen}
  sx={{
    color: "white",
    transition: "transform 0.2s ease",
    "&:hover": {
      transform: "translateY(-2px)",
      backgroundColor: "transparent", // prevent grey ripple background
    },
  }}
>
  <AccountCircleIcon fontSize="large" />
</IconButton>
<Menu 
 anchorEl={anchorE1}
 open = {open}
 onClose={handleMenuClose}
 anchorOrigin={{
  vertical: "bottom",
  horizontal: "right",
 }}transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            PaperProps={{
              sx: { bgcolor: "#F8FBF0", color: "#333", borderRadius: 2, minWidth: 160 },
            }}
          >
            <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
            
            <MenuItem onClick={()=>{handleMenuClose();navigate("/Login");}}>Login/Register</MenuItem>
            
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

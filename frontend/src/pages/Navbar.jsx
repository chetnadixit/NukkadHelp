import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

const darkOlive = "#556B2F"; // Dark background
const paleGreen = "#C8D9B0"; // Text and button accent

const Navbar = () => {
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
          <Button sx={{ color: paleGreen }}>Home</Button>
          <Button sx={{ color: paleGreen }}>About</Button>
          <Button sx={{ color: paleGreen }}>Services</Button>
          <Button sx={{ color: paleGreen }}>Contact</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;

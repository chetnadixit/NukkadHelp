import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from "jwt-decode"
import { useNavigate } from 'react-router-dom';

// Color Palette
const darkOlive = '#556B2F'; 
const mediumOlive = '#7C934E'; 
const paleGreen = '#C8D9B0'; 
const veryLightGreen = '#F8FBF0'; 

// --- Styles Object (CSS-in-JS) ---
const styles = {
 // 1. Overall Page Background and Centering
 body: {
  fontFamily: 'Arial, sans-serif',
  backgroundColor: veryLightGreen,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  // These two properties make it full-screen
  minHeight: '100vh', // Ensures it takes up the full viewport height
  width: '100%',     // Ensures it takes up the full viewport width
  margin: 0,
  padding: '20px',
  boxSizing: 'border-box',
 },
 // 2. Login Card Container
 container: {
  backgroundColor: paleGreen,
  borderRadius: '8px',
  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)', 
  width: '100%',
  maxWidth: '400px',
  overflow: 'hidden',
 },
 // 3. Header Section
 header: {
  backgroundColor: darkOlive,
  color: veryLightGreen,
  padding: '25px 30px',
  textAlign: 'center',
 },
 headerTitle: {
  margin: 0,
  fontSize: '1.8em',
 },
 // 4. Form and Groups
 form: {
  padding: '30px',
 },
 formGroup: {
  marginBottom: '20px',
 },
 label: {
  display: 'block',
  marginBottom: '8px',
  fontWeight: 'bold',
  color: darkOlive,
  fontSize: '0.95em',
 },
 input: {
  width: '100%',
  padding: '12px',
  border: `1px solid ${mediumOlive}`,
  borderRadius: '4px',
  boxSizing: 'border-box',
  fontSize: '1em',
  backgroundColor: 'white',
 },
 // 5. Button 
 button: {
  width: '100%',
  padding: '12px',
  backgroundColor: darkOlive, 
  color: veryLightGreen,
  border: 'none',
  borderRadius: '4px',
  fontSize: '1.1em',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '10px',
  transition: 'background-color 0.3s ease',
 },
 buttonHover: { 
  backgroundColor: mediumOlive,
 },
 // 6. Forgot Password Link
 forgot: {
  textAlign: 'center',
  marginTop: '20px',
  fontSize: '0.9em',
 },
 forgotLink: {
  color: darkOlive,
  textDecoration: 'none',
  fontWeight: 'bold',
 },
 // 7. New Registration Section
 registerSection: {
  backgroundColor: veryLightGreen, 
  padding: '15px 30px',
  textAlign: 'center',
  borderTop: `1px solid ${paleGreen}`,
  fontSize: '0.9em',
 },
 registerLink: {
  color: darkOlive,
  textDecoration: 'none',
  fontWeight: 'bold',
  marginLeft: '5px',
  transition: 'color 0.3s ease',
 },
 registerLinkHover: {
  color: mediumOlive,
  textDecoration: 'underline',
 }
};
// --- React Component ---
const Login = () => {
    const navigate = useNavigate(); 
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [isButtonHovered, setIsButtonHovered] = useState(false);
 const [isLinkHovered, setIsLinkHovered] = useState(false);
 const handleSubmit = (e) => {
  e.preventDefault();
  // Placeholder for actual authentication logic
  alert(`Attempting login for: ${email}`);
 };
 const handleRegisterClick = (e) => {
  e.preventDefault();
  navigate('/register');
  
 };
 const currentButtonStyle = isButtonHovered 
  ? { ...styles.button, ...styles.buttonHover } 
  : styles.button;
 const currentRegisterLinkStyle = isLinkHovered
 ? { ...styles.registerLink, ...styles.registerLinkHover }
  : styles.registerLink;
 return (
  <div style={styles.body}>
    <div style={styles.container}>
     {/* Header */}
     <header style={styles.header}>
      <h1 style={styles.headerTitle}>Welcome Back</h1>
     </header>
     
     <form style={styles.form} onSubmit={handleSubmit}>
      
    
      {/* Email Field */}
      <div style={styles.formGroup}>
       <label style={styles.label} htmlFor="email">Email Address</label>
       <input 
        style={styles.input}
        type="email" 
        id="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com" 
        required
       />
      </div>
      
      {/* Password Field */}
      <div style={styles.formGroup}>
       <label style={styles.label} htmlFor="password">Password</label>
       <input 
        style={styles.input}
        type="password" 
        id="password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password" 
        required
       />
      </div>
      
      {/* Submit Button */}
      <button 
       type="submit" 
       style={currentButtonStyle}
       onMouseEnter={() => setIsButtonHovered(true)}
       onMouseLeave={() => setIsButtonHovered(false)}
      >
       Log In
      </button>
      
      <p style={styles.forgot}>
       <a href="#" style={styles.forgotLink}>Forgot Password?</a>
      </p>
     </form>
     <GoogleLogin onSuccess={(credentialResponse) =>{
        console.log(credentialResponse)
        console.log(jwtDecode(credentialResponse))
     }} onError={() => console.log("Login Failed")}/>
     {/* --- New Section: Create Account --- */}
     <div style={styles.registerSection}>
       <p>Don't have an account? 
         <a 
           href="/register" // Placeholder route
           style={currentRegisterLinkStyle}
           onMouseEnter={() => setIsLinkHovered(true)}
           onMouseLeave={() => setIsLinkHovered(false)}
           onClick={handleRegisterClick}
         >
           Create Account
         </a>
       </p>
     </div>
     {/* ------------------------------------- */}
    </div>
  </div>
 );
};
export default Login;
import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  createTheme,
  ThemeProvider,
  CssBaseline,
  alpha,
} from '@mui/material';

// --- MUI Icons (Using standard MUI icons for compatibility) ---
import SearchIcon from '@mui/icons-material/Search';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ShieldIcon from '@mui/icons-material/Shield';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import StarIcon from '@mui/icons-material/Star';
import HandshakeIcon from '@mui/icons-material/Handshake';
import Navbar from './Navbar';

// --- Color Palette from the Green Image ---
const darkOlive = '#556B2F'; // Primary Dark / Hero Background
const mediumOlive = '#7C934E'; // Used for highlights/accents
const paleGreen = '#C8D9B0'; // Secondary / Button Color / Provider Section Background
const veryLightGreen = '#F8FBF0'; // Default Page Background / Customer Section Background

const textLight = '#FFFFFF';
const textDark = '#333333';

// --- Custom MUI Theme with Green Palette ---
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: darkOlive, // Dark Olive Green
      dark: darkOlive,
      contrastText: textLight,
    },
    secondary: {
      main: paleGreen, // Pale Green
      dark: mediumOlive,
      contrastText: textDark, // Dark text on light button
    },
    background: {
      default: veryLightGreen, // Very Light Green Page Background
      paper: textLight, // White for main card backgrounds
    },
    text: {
      primary: textDark,
      secondary: mediumOlive,
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h3: { fontWeight: 700, fontSize: '2.5rem' },
    h4: { fontWeight: 600, fontSize: '2rem', color: darkOlive },
    h5: { fontWeight: 400, fontSize: '1.25rem' },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '4px',
          transition: 'background-color 0.3s, transform 0.2s',
          '&:hover': {
            transform: 'translateY(-2px)',
          }
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
          transition: '0.3s',
          '&:hover': {
            boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)',
          },
        }
      }
    }
  },
});

const Home = () => {
  // Data for the Customer Benefits Section
  const customerBenefits = [
    {
      title: 'Search & Discover',
      description: 'Easily search for plumbers, electricians, and more using location-based filtering.',
      icon: <SearchIcon fontSize="large" sx={{ color: mediumOlive }} />,
    },
    {
      title: 'Book Instantly',
      description: 'Select a time slot that works best for you and confirm your booking in seconds.',
      icon: <CalendarMonthIcon fontSize="large" sx={{ color: mediumOlive }} />,
    },
    {
      title: 'Safe & Secure',
      description: 'All providers are thoroughly verified and background-checked for your peace of mind.',
      icon: <ShieldIcon fontSize="large" sx={{ color: mediumOlive }} />,
    },
    {
      title: 'Transparent Pricing',
      description: 'View service estimates and hourly rates upfront—no hidden fees, ever.',
      icon: <AttachMoneyIcon fontSize="large" sx={{ color: mediumOlive }} />,
    },
  ];

  // Data for the Provider Benefits Section
  const providerBenefits = [
    {
      title: 'Register Your Service',
      description: 'Create a detailed profile showcasing your skills, experience, and availability.',
      // Placeholder image URL
      image: 'https://placehold.co/400x250/A0B272/556B2F?text=Profile+Setup', 
      alt: 'Setup a service profile',
    },
    {
      title: 'Get Noticed',
      description: 'Receive job requests directly from customers in your area. More jobs, more visibility!',
      // Placeholder image URL
      image: 'https://placehold.co/400x250/7C934E/FFFFFF?text=Job+Leads', 
      alt: 'Receive job requests',
    },
    {
      title: 'Build Your Reputation',
      description: 'High ratings and positive reviews will boost your rank, bringing in consistent work.',
      // Placeholder image URL
      image: 'https://placehold.co/400x250/556B2F/FFFFFF?text=High+Ratings', 
      alt: 'Build your reputation',
    },
    {
      title: 'Flexible Scheduling',
      description: 'Manage your own calendar and accept jobs when it suits your personal availability.',
      // Placeholder image URL
      image: 'https://placehold.co/400x250/C8D9B0/556B2F?text=Flexible+Schedule', 
      alt: 'Manage your schedule',
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar></Navbar>

      {/* --- Main Page Container --- */}
      <Box sx={{ bgcolor: theme.palette.background.default, minHeight: '100vh', pt: { xs: 4, md: 8 }, pb: { xs: 4, md: 8 } }}>
        
        {/* --- 1. Hero Section (Constrained Width, Dark Olive Background) --- */}
        <Box 
          sx={{
            py: { xs: 8, md: 10 },
            bgcolor: theme.palette.primary.main, // Dark Olive Green background
            color: theme.palette.primary.contrastText, // White text
            textAlign: 'center',
            width: { xs: '95%', sm: '85%', md: '70%', lg: '60%' }, // Responsive Constrained Width
            mx: 'auto', // Center horizontally
            borderRadius: '12px', // Soft rounded corners
            boxShadow: `0px 8px 25px ${alpha(textDark, 0.2)}`, // Prominent shadow
            mb: { xs: 8, md: 12 }, // Margin below hero section
          }}
        >
          {/* Inner Content Container - Used to constrain text width further */}
          
            {/* Main Heading */}
            <Typography 
              variant="h3" 
              component="h1" 
              gutterBottom 
              sx={{ mb: 2.5, fontWeight: 700, color: textLight }}
            >
              Your Local Help, Just a Click Away!
            </Typography>
            
            {/* Subheading */}
            <Typography 
              variant="h5" 
              component="p" 
              sx={{ mb: 5, color: textLight, maxWidth: '85%', mx: 'auto' }} 
            >
              Connect with trusted plumbers, electricians, and daily workers in your neighborhood.
            </Typography>
            
            {/* Action Buttons Box (Asymmetrical layout) */}
            <Box 
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '12px', 
                flexDirection: { xs: 'column', sm: 'row' } // Stack on mobile
              }}
            >
              <Button
                variant="contained"
                color="secondary" // Pale Green for buttons
                size="large"
                sx={{ 
                  fontWeight: 'bold',
                  boxShadow: 'none',
                  padding: { xs: '12px 30px', sm: '10px 22px' }, // Asymmetrical padding on desktop
                  color: textDark, 
                  width: { xs: '100%', sm: 'auto' }
                }}
              >
                Find a Service
              </Button>
              <Button
                variant="contained"
                color="secondary" // Pale Green for buttons
                size="large"
                sx={{ 
                  fontWeight: 'bold',
                  boxShadow: 'none',
                  padding: { xs: '12px 30px', sm: '10px 18px' }, // Asymmetrical padding on desktop
                  color: textDark, 
                  width: { xs: '100%', sm: 'auto' }
                }}
              >
                Join as a Provider
              </Button>
            </Box>
          
        </Box>

        {/* --- 2. Customer Section: Seamless Service --- */}
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: theme.palette.background.default }}>
          <Container maxWidth="lg">
            <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mb: 8 }}>
              Seamless Service for Customers
            </Typography>
            <Grid container spacing={4} alignItems="stretch">
  {customerBenefits.map((item, index) => (
    <Grid item xs={12} sm={6} md={3} key={index} sx={{ display: 'flex' }}>
      <Card
        sx={{
          flex: 1, // makes all cards stretch to equal height within grid
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 3,
          textAlign: 'center',
          borderRadius: 3,
          boxShadow: 2,
        }}
      >
        <Box
          sx={{
            mb: 2,
            p: 2,
            bgcolor: paleGreen,
            borderRadius: '50%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {item.icon}
        </Box>

        <Typography
          variant="h6"
          component="h3"
          gutterBottom
          sx={{ color: darkOlive, fontWeight: 'bold' }}
        >
          {item.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.primary"
          sx={{
            flexGrow: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {item.description}
        </Typography>
      </Card>
    </Grid>
  ))}
</Grid>

          </Container>
        </Box>

        {/* --- 3. Provider Section: Grow Your Business (Contrasting Pale Green Background) --- */}
        <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: paleGreen }}> 
          <Container maxWidth="lg">
            <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mb: 8, color: darkOlive }}>
              Grow Your Business as a Provider
            </Typography>
            <Grid container spacing={4}>
              {providerBenefits.map((item, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card sx={{ minHeight: 400, display: 'flex', flexDirection: 'column' }}>
                    <CardMedia
                      component="img"
                      height="180"
                      image={item.image}
                      alt={item.alt}
                      // Fallback for image loading
                      onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x250/C8D9B0/556B2F?text=Image+Error'; }}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" component="h3" gutterBottom sx={{ color: darkOlive }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.primary">
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* --- 4. Call to Action Footer --- */}
        <Box sx={{ py: 6, bgcolor: mediumOlive, textAlign: 'center' }}>
          <Container>
            <Typography variant="h5" sx={{ color: textLight, mb: 2, fontWeight: 600 }}>
              Ready to find or offer services?
            </Typography>
            <Button
              variant="contained"
              color="primary" // Dark Olive for final CTA
              size="large"
              sx={{ fontWeight: 'bold', color: textLight, padding: '10px 30px' }}
            >
              Get Started Now
            </Button>
          </Container>
        </Box>

      </Box>
    </ThemeProvider>
  );
};

export default Home;

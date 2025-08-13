import React, { useState, useRef } from 'react';
import { Box, CssBaseline, Drawer } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import Sidebar from './components/Sidebar';
import DrinkList from './components/DrinkList';
import Footer from './components/Footer';
import Hero from './components/Hero';
import drinksData from './drinks.json';
import './App.css';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const mainContentRef = useRef<HTMLDivElement>(null);

  const handleSelect = (category: string) => {
    setSidebarOpen(false);

    // Find the category element and scroll to it
    const element = document.getElementById(`category-${category}`);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            height: '100vh',
            position: 'relative',
            marginLeft: 'calc(50% - 50vw)',
            marginRight: 'calc(50% - 50vw)',
            '& > *': {
              width: '100%',
              height: '100%',
            },
          }}
        >
          <Hero onMenuClick={toggleSidebar} />
        </Box>

        {/* Inner container for constrained-width content */}
        <Box
          sx={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '2rem',
            position: 'relative',
          }}
        >
          {/* Sidebar */}
          <Drawer
            variant="temporary"
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              '& .MuiDrawer-paper': {
                width: { xs: '100%', sm: '320px' },
                boxSizing: 'border-box',
                borderRight: '1px solid',
                borderColor: 'primary.main',
                bgcolor: 'background.paper',
                boxShadow: 3,
              },
            }}
          >
            <Box sx={{ pt: { xs: 2, sm: 3 } }}>
              <Sidebar data={drinksData} onSelect={handleSelect} />
            </Box>
          </Drawer>

          {/* Main Content Area */}
          <Box
            ref={mainContentRef}
            component="main"
            sx={{
              position: 'relative',
              bgcolor: 'background.default',
              width: '100%',
              minHeight: '100vh',
            }}
          >
            <DrinkList data={drinksData} />
            <Footer />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;

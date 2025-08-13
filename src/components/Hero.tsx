import React, { useEffect, useState } from 'react';
import { Box, Button, IconButton, Fade } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import heroImage from '../assets/hero.jpg';
import Logo from './Logo';

interface HeroProps {
  onMenuClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onMenuClick }) => {
  const [showHero, setShowHero] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Start the animation sequence
    const heroTimer = setTimeout(() => setShowHero(true), 100);
    const logoTimer = setTimeout(() => setShowLogo(true), 400);
    const buttonTimer = setTimeout(() => setShowButton(true), 2000);

    return () => {
      clearTimeout(heroTimer);
      clearTimeout(logoTimer);
      clearTimeout(buttonTimer);
    };
  }, []);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      {/* Hero Image */}
      <Fade in={showHero} timeout={800}>
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          }}
        >
          <img src={heroImage} alt="The Eccentric Pub" />
        </Box>
      </Fade>

      {/* Semi-transparent overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          bgcolor: 'rgba(34, 34, 34, 0.75)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Logo show={showLogo} />

        {/* CTA Button */}
        <Fade in={showButton} timeout={800}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => {
              const menuSection = document.getElementById('drink-list');
              if (menuSection) {
                const y =
                  menuSection.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }
            }}
            sx={{
              color: '#f8eee0',
              borderColor: '#d9bc80',
              fontSize: { xs: '1rem', sm: '1.25rem' },
              px: { xs: 4, sm: 6 },
              py: { xs: 1, sm: 1.5 },
              borderWidth: 2,
              letterSpacing: '0.1em',
              '&:hover': {
                borderWidth: 2,
                borderColor: '#d9bc80',
                color: '#d9bc80',
                bgcolor: 'rgba(217, 188, 128, 0.1)',
              },
            }}
          >
            MENU
          </Button>
        </Fade>
      </Box>

      {/* Hamburger Menu */}
      <IconButton
        onClick={onMenuClick}
        sx={{
          position: 'fixed',
          top: { xs: 16, sm: 24 },
          left: { xs: 16, sm: 24 },
          color: '#d9bc80',
          bgcolor: 'rgba(34, 34, 34, 0.8)',
          zIndex: 1300,
          '&:hover': {
            bgcolor: 'rgba(34, 34, 34, 0.9)',
            color: '#f8eee0',
          },
        }}
      >
        <MenuIcon />
      </IconButton>
    </Box>
  );
};

export default Hero;

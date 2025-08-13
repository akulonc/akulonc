import React from 'react';
import { Box } from '@mui/material';

interface LogoProps {
  show: boolean;
  size?: 'small' | 'large';
}

const Logo: React.FC<LogoProps> = ({ show, size = 'large' }) => {
  const isSmall = size === 'small';

  return (
    <Box
      sx={{
        width: isSmall
          ? { xs: '160px', sm: '180px' }
          : { xs: '200px', sm: '300px', md: '400px' },
        height: 'auto',
        mb: isSmall ? 0 : 4,
        filter: 'drop-shadow(0px 4px 8px rgba(0, 0, 0, 0.3))',
        opacity: show ? 1 : 0,
        transition: 'opacity 0.6s ease-out',
        '& .main-title': {
          opacity: 0,
          animation: show ? 'fadeIn 0.8s ease-out forwards' : 'none',
          animationDelay: '0.4s',
        },
        '& .decorative-line': {
          opacity: 0,
          transformOrigin: 'center',
          transform: 'scaleX(0)',
          animation: show ? 'lineGrow 1s ease-out forwards' : 'none',
          animationDelay: '0.7s',
        },
        '& .subtitle': {
          opacity: 0,
          animation: show ? 'fadeInUp 0.8s ease-out forwards' : 'none',
          animationDelay: '1.0s',
        },
        '& .bottom-text': {
          opacity: 0,
          animation: show ? 'fadeInUp 0.8s ease-out forwards' : 'none',
          animationDelay: '1.3s',
        },
        '@keyframes fadeIn': {
          from: {
            opacity: 0,
          },
          to: {
            opacity: 1,
          },
        },
        '@keyframes fadeInUp': {
          from: {
            opacity: 0,
            transform: 'translateY(20px)',
          },
          to: {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
        '@keyframes lineGrow': {
          from: {
            opacity: 0,
            transform: 'scaleX(0)',
          },
          to: {
            opacity: 1,
            transform: 'scaleX(1)',
          },
        },
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main Title */}
        <text
          className="main-title"
          x="250"
          y="220"
          fill="#d9bc80"
          fontFamily="BodoniFLF"
          fontSize={isSmall ? '40' : '48'}
          fontWeight="600"
          textAnchor="middle"
          letterSpacing="0.2em"
        >
          A KÜLÖNC
        </text>

        {/* Subtitle */}
        <text
          className="subtitle"
          x="250"
          y="270"
          fill="#f8eee0"
          fontFamily="BodoniFLF"
          fontSize={isSmall ? '20' : '24'}
          fontWeight="400"
          textAnchor="middle"
          letterSpacing="0.5em"
        >
          THE ECCENTRIC
        </text>

        {/* Decorative line under A KÜLÖNC */}
        <line
          className="decorative-line"
          x1="150"
          y1="235"
          x2="350"
          y2="235"
          stroke="#d9bc80"
          strokeWidth="2"
        />

        {/* Bottom text */}
        <text
          className="bottom-text"
          x="250"
          y="320"
          fill="#f8eee0"
          fontFamily="BodoniFLF"
          fontSize={isSmall ? '14' : '16'}
          fontWeight="400"
          textAnchor="middle"
          letterSpacing="0.4em"
        >
          THE DRINK MAKER
        </text>
      </svg>
    </Box>
  );
};

export default Logo;

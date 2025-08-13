import React from 'react';
import { Stack, Typography, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import PublicIcon from '@mui/icons-material/Public';
import StarIcon from '@mui/icons-material/Star';

const socialLinks = [
  {
    icon: <FacebookIcon />,
    href: 'https://www.facebook.com/profile.php?id=100039598586336',
    label: 'Facebook',
  },
  {
    icon: <InstagramIcon />,
    href: 'https://www.instagram.com/p/DG3mvWkotky/',
    label: 'Instagram',
  },
  {
    icon: <PublicIcon />,
    href: 'https://restaurantguru.com/A-kulonc-The-eccentric-pub-Budapest',
    label: 'Restaurant Guru',
  },
  {
    icon: <StarIcon />,
    href: 'https://www.tripadvisor.in/Restaurant_Review-g274887-d28086780-Reviews-A_Kulonc-Budapest_Central_Hungary.html',
    label: 'TripAdvisor',
  },
];

const SocialLinks: React.FC = () => {
  return (
    <Stack spacing={2} alignItems="center">
      <Typography
        variant="h6"
        sx={{
          color: 'primary.main',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Follow Us
      </Typography>
      <Stack direction="row" spacing={2}>
        {socialLinks.map((social, index) => (
          <IconButton
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            sx={{
              color: 'text.primary',
              '&:hover': {
                color: 'primary.main',
                transform: 'scale(1.1)',
                transition: 'all 0.2s',
              },
            }}
          >
            {social.icon}
          </IconButton>
        ))}
      </Stack>
    </Stack>
  );
};

export default SocialLinks;

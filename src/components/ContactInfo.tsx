import React from 'react';
import { Box, Stack, Typography, Link } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PlaceIcon from '@mui/icons-material/Place';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const ContactInfo: React.FC = () => {
  return (
    <Stack spacing={1.5} alignItems={{ xs: 'center', sm: 'flex-start' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <AccessTimeIcon sx={{ color: 'primary.main', fontSize: '1.1rem' }} />
        <Typography variant="body1">Open daily 17:00 - 03:00</Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <PlaceIcon sx={{ color: 'primary.main', fontSize: '1.1rem' }} />
        <Typography variant="body1">Havas Utca 7, Budapest, HU 1056</Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <PhoneIcon sx={{ color: 'primary.main', fontSize: '1.1rem' }} />
        <Link
          href="tel:+36706731157"
          sx={{
            color: 'text.primary',
            textDecoration: 'none',
            '&:hover': { color: 'primary.main' },
          }}
        >
          +36 70 673 1157
        </Link>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <EmailIcon sx={{ color: 'primary.main', fontSize: '1.1rem' }} />
        <Link
          href="mailto:sikkimpub@gmail.com"
          sx={{
            color: 'text.primary',
            textDecoration: 'none',
            '&:hover': { color: 'primary.main' },
          }}
        >
          sikkimpub@gmail.com
        </Link>
      </Box>
    </Stack>
  );
};

export default ContactInfo;

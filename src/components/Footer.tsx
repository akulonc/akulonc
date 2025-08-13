import React from 'react';
import { Box, Container, Stack } from '@mui/material';
import ContactInfo from './ContactInfo';
import SocialLinks from './SocialLinks';
import Copyright from './Copyright';

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        borderTop: '1px solid',
        borderColor: 'primary.main',
        py: { xs: 3, sm: 4 },
        mt: 'auto',
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems="center"
            spacing={{ xs: 2, sm: 0 }}
          >
            <ContactInfo />
            <SocialLinks />
          </Stack>
          <Copyright />
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;

import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const TopInfoBar: React.FC = () => {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'primary.main',
        py: 0.75,
      }}
    >
      <Container maxWidth="xl">
        <Typography
          variant="h6"
          align="center"
          sx={{
            color: 'primary.main',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: { xs: '0.875rem', sm: '1rem' },
          }}
        >
          Welcome to The Eccentric Pub
        </Typography>
      </Container>
    </Box>
  );
};

export default TopInfoBar;

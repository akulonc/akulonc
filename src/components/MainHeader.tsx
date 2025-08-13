import React from 'react';
import { Box, Container, Stack, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

interface MainHeaderProps {
  onSidebarToggle: () => void;
}

const MainHeader: React.FC<MainHeaderProps> = ({ onSidebarToggle }) => {
  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'primary.main',
        py: { xs: 1, sm: 2 },
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <IconButton
              onClick={onSidebarToggle}
              sx={{
                color: 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default MainHeader;

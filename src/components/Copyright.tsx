import React from 'react';
import { Typography } from '@mui/material';

const Copyright: React.FC = () => {
  return (
    <Typography
      variant="body2"
      align="center"
      sx={{
        opacity: 0.8,
        pt: { xs: 1, sm: 2 },
        borderTop: '1px solid',
        borderColor: 'primary.main',
      }}
    >
      © {new Date().getFullYear()} A Különc. All rights reserved.
    </Typography>
  );
};

export default Copyright;

import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  palette: {
    mode: 'dark',
    primary: {
      main: '#d9bc80',
    },
    text: {
      primary: '#f8eee0',
      secondary: '#f8eee0',
    },
    background: {
      default: '#222222',
      paper: '#222222',
    },
    divider: '#d9bc80',
  },
  typography: {
    fontFamily: 'Raleway, Arial, sans-serif',
    h1: {
      fontFamily: 'BodoniFLF-Bold, serif',
      fontWeight: 700,
      color: '#d9bc80',
      letterSpacing: '0.02em',
      fontSize: '2rem',
      '@media (min-width:600px)': {
        fontSize: '2.5rem',
      },
      '@media (min-width:900px)': {
        fontSize: '3rem',
      },
    },
    h2: {
      fontFamily: 'BodoniFLF-Bold, serif',
      fontWeight: 700,
      color: '#d9bc80',
      letterSpacing: '0.02em',
      fontSize: '1.75rem',
      '@media (min-width:600px)': {
        fontSize: '2rem',
      },
      '@media (min-width:900px)': {
        fontSize: '2.5rem',
      },
    },
    h3: {
      fontFamily: 'BodoniFLF-Bold, serif',
      fontWeight: 700,
      color: '#d9bc80',
      letterSpacing: '0.02em',
      fontSize: '1.5rem',
      '@media (min-width:600px)': {
        fontSize: '1.75rem',
      },
      '@media (min-width:900px)': {
        fontSize: '2rem',
      },
    },
    h4: {
      fontFamily: 'BodoniFLF-Bold, serif',
      fontWeight: 700,
      color: '#d9bc80',
      letterSpacing: '0.02em',
      fontSize: '1.25rem',
      '@media (min-width:600px)': {
        fontSize: '1.5rem',
      },
      '@media (min-width:900px)': {
        fontSize: '1.75rem',
      },
    },
    h5: {
      fontFamily: 'BodoniFLF-Roman, serif',
      fontWeight: 500,
      color: '#d9bc80',
      letterSpacing: '0.02em',
      fontSize: '1.1rem',
      '@media (min-width:600px)': {
        fontSize: '1.25rem',
      },
      '@media (min-width:900px)': {
        fontSize: '1.5rem',
      },
    },
    h6: {
      fontFamily: 'BodoniFLF-Roman, serif',
      fontWeight: 500,
      color: '#d9bc80',
      letterSpacing: '0.02em',
      fontSize: '1rem',
      '@media (min-width:600px)': {
        fontSize: '1.1rem',
      },
      '@media (min-width:900px)': {
        fontSize: '1.25rem',
      },
    },
    subtitle1: {
      fontFamily: 'Raleway, Arial, sans-serif',
      color: '#f8eee0',
      letterSpacing: '0.03em',
      fontSize: '0.875rem',
      '@media (min-width:600px)': {
        fontSize: '1rem',
      },
    },
    body1: {
      fontFamily: 'Raleway, Arial, sans-serif',
      color: '#f8eee0',
      letterSpacing: '0.03em',
      fontSize: '0.875rem',
      '@media (min-width:600px)': {
        fontSize: '1rem',
      },
    },
    body2: {
      fontFamily: 'Raleway, Arial, sans-serif',
      color: '#f8eee0',
      letterSpacing: '0.03em',
      fontSize: '0.75rem',
      '@media (min-width:600px)': {
        fontSize: '0.875rem',
      },
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '@font-face': [
          {
            fontFamily: 'BodoniFLF-Roman',
            src: 'url("/fonts/BodoniFLF-Roman.woff") format("woff")',
            fontWeight: 'normal',
            fontStyle: 'normal',
            fontDisplay: 'swap',
          },
          {
            fontFamily: 'BodoniFLF-Bold',
            src: 'url("/fonts/BodoniFLF-Bold.woff") format("woff")',
            fontWeight: 'bold',
            fontStyle: 'normal',
            fontDisplay: 'swap',
          },
        ],
        body: {
          backgroundColor: '#222222',
          color: '#f8eee0',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: '#d9bc80',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#f8eee0',
          '&:hover': {
            color: '#d9bc80',
          },
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontFamily: 'Raleway, Arial, sans-serif',
          color: '#f8eee0',
          letterSpacing: '0.03em',
        },
        secondary: {
          fontFamily: 'Raleway, Arial, sans-serif',
          color: '#f8eee0',
          letterSpacing: '0.03em',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontFamily: 'BodoniFLF-Roman, serif',
          fontWeight: 500,
          color: '#d9bc80',
          fontSize: '1rem',
          '@media (min-width:600px)': {
            fontSize: '1.1rem',
          },
          letterSpacing: '0.02em',
        },
        body: {
          fontFamily: 'Raleway, Arial, sans-serif',
          letterSpacing: '0.03em',
          fontSize: '0.875rem',
          '@media (min-width:600px)': {
            fontSize: '1rem',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          width: '100%',
          '@media (min-width:600px)': {
            width: '240px',
          },
        },
      },
    },
  },
});

export default theme;

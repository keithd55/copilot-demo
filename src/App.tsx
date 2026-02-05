import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box, Typography } from '@mui/material';
import Comments from './components/Comments';
import { dummyComments } from './data/commentsData';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#ce93d8',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
  },
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          padding: '20px',
          background: 'linear-gradient(135deg, #1a237e 0%, #4a148c 100%)',
        }}
      >
        <Box
          component="header"
          sx={{
            textAlign: 'center',
            marginBottom: '40px',
            padding: '30px 20px',
            background: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          }}
        >
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              marginBottom: '10px',
              color: '#fff',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
            }}
          >
            Hierarchical Comments Demo
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          >
            A TypeScript React module for rendering nested comments and replies
          </Typography>
        </Box>
        <Box
          component="main"
          sx={{
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          <Comments comments={dummyComments} title="Discussion" />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;

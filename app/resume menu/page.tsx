'use client'
import { createTheme, Stack } from "@mui/material"
import {Box} from "@mui/material"
import {Typography} from "@mui/material"
import React from "react"
import {ThemeProvider} from "@mui/material"


const theme = createTheme({
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 800,
      letterSpacing: '0.1em',
      fontSize: '0.9rem',
      textTransform: 'uppercase',
    },
  },
  palette: {
    background: {
      default: '#FFC045',
    },
    text: {
      primary: '#3D2E1E',
    },
  },
});

const DashedLine = () => (
  <Box
    sx={{
      height: '35px',
      width: '1px',
      borderLeft: '2px dashed #3D2E1E',
      opacity: 0.6,
      my: 0.5,
    }}
  />
);

const CircleDot = () => (
  <Box
    sx={{
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      backgroundColor: '#3D2E1E',
      my: 0.5,
    }}
  />
);

type MenuProbs = { Name:String , height:any}

export default function ResumeMenu({Name, height}:MenuProbs) {
  const menuItems = [
    { label: 'HOME', active: Name === 'HOME' },
    { label: 'ABOUT ME', active: Name === 'ABOUT ME'  },
    { label: 'RESUME', active: Name === 'RESUME' },
    { label: 'PORTFOLIO', active: Name === 'PORTFOLIO' },
    { label: 'CONTACT', active: false },
  ];



  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          height:{height},
          width: '100%',
          bgcolor: 'background.default',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 2,
        }}
      >
        <Stack alignItems="center">
          <CircleDot />
          {menuItems.map((item, index) => (
            <React.Fragment key={item.label}>
              <DashedLine />
              <Typography
                variant="h6"
                sx={{
                  color: item.active ? '#FFFFFF' : 'text.primary',
                  cursor: 'pointer',
                  transition: '0.3s',
                  '&:hover': {
                    opacity: 0.7,
                  },
                }}
              >
                {item.label}
              </Typography>
            </React.Fragment>
          ))}
          <DashedLine />
          <CircleDot />
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
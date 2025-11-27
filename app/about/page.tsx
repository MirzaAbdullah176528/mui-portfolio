'use client'
import { createTheme, Stack } from "@mui/material"
import {Box} from "@mui/material"
import {Typography} from "@mui/material"
import {Paper} from "@mui/material"
import ResumeMenu from "../resume menu/page"
import { Card } from "@mui/material"
import DevicesIcon from '@mui/icons-material/Devices';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import Heading from "../heading/page"
import { Span } from "next/dist/trace"
import Skeleton from "../skeleton/page"
import React from 'react';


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


function Remain() {
  return (
    <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'column'}}>
      <Typography variant="h5" sx={{ display: "flex", alignItems: 'center', justifyContent: 'center', gap: 2 }}>
        I'M <Typography variant="h5" component={'span'} sx={{ fontWeight: 700 }}> Abdullah Hassan, </Typography> Web-developer/Front-end Developer
      </Typography>

      <Typography sx={{ textAlign: 'center', width: '60vw', mb: 5, mx: 'auto' }}>
        Proficient in front-end
        development with hands-on experience
        in HTML, CSS, JavaScript, and React.
        Skilled in building responsive, user-centric
        interfaces with clean component architecture
        and optimized performance workflows.
      </Typography>

      {/* Added mx: 'auto' to center this container if the parent is wide */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '60vw', mx: 'auto' }}>
        
        <Box sx={{ width: '30vw' }}>
          <Paper elevation={5} sx={{ width: '30vw', height: '100%', bgcolor: '#000', p: 2 }}>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* FIXED: justifyContent: 'ceter' -> 'center' */}
              <Card sx={{ bgcolor: '#000', width: '15vw', borderRight: '2px solid #fff', borderBottom: '2px solid #fff', p: 1, borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <Typography sx={{ color: '#FFC045' }} variant="h3">5+</Typography>
                <Typography variant="caption" sx={{ color: '#E6E6E6' }}>Experience</Typography>
              </Card>
              {/* FIXED: justifyContent: 'ceter' -> 'center' */}
              <Card sx={{ bgcolor: '#000', width: '15vw', display: 'flex', borderBottom: '2px solid #fff', p: 1, borderRadius: 0, alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <Typography variant="h3" sx={{ color: '#FFC045' }}>20+</Typography>
                <Typography variant="caption" sx={{ color: '#E6E6E6' }}>Real-World Projects</Typography>
              </Card>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* FIXED: justifyContent: 'ceter' -> 'center' */}
              <Card sx={{ bgcolor: '#000', width: '15vw', display: 'flex', alignItems: 'center', p: 1, borderRight: '2px solid #fff', borderRadius: 0, justifyContent: 'center', flexDirection: 'column' }}>
                <Typography sx={{ color: '#FFC045' }} variant="h3">100+</Typography>
                <Typography variant="caption" sx={{ color: '#E6E6E6' }}>Happy Client</Typography>
              </Card>
              {/* FIXED: justifyContent: 'ceter' -> 'center' */}
              <Card sx={{ bgcolor: '#000', width: '15vw', display: 'flex', alignItems: 'center', p: 1, justifyContent: 'center', flexDirection: 'column' }}>
                <Typography variant="h3" sx={{ color: '#FFC045' }}>20+</Typography>
                <Typography variant="caption" sx={{ color: '#E6E6E6' }}>Real-World Projects</Typography>
              </Card>
            </Box>
          </Paper>
        </Box>

        <Box sx={{ width: '25vw', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', flexDirection: 'column' }}>

          <Typography variant="h5">What I do</Typography>

          {/* Section 1 */}
          <Box sx={{ width: '25vw', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 2, mt: 2 }}>
            <DevicesIcon sx={{ fontSize: 40, mb: 1 }} />
            <Box>
              <Typography variant="subtitle1">Build responsive sites</Typography>
              <Typography variant="caption" sx={{ textAlign: 'center' }}>Build responsive, high-performance user interfaces.</Typography>
            </Box>
          </Box>

          <Box sx={{ width: '25vw', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 2, mt: 2 }}>
            <ViewModuleIcon sx={{ fontSize: 40, mb: 1 }} />
            <Box>
              {/* FIXED: Modren -> Modern */}
              <Typography variant="subtitle1">Modern styling technique</Typography>
              <Typography variant="caption" sx={{ textAlign: 'center' }}>Develop clean, modular, and reusable front-end components.</Typography>
            </Box>
          </Box>

        </Box>

      </Box>
    </Box>
  )
}

export default function About(){

    return(
      <Skeleton MenuActive='ABOUT ME' headingText="ABOUT ME"  height={600} remainingDesgin={Remain()}/>
    )

}


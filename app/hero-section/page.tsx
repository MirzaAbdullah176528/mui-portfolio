'use client'

import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Stack, Typography } from '@mui/material';
import { Height } from '@mui/icons-material';
import { Paper } from '@mui/material';


const pdf = {
    border:'1px solid black'
}

const main = {
    width:'100%',
    height:'100%',
    display:'flex',
    alignItem:'center',
    justifyContenct:'center'
}

const hero_style ={
    display:"flex",
    alignItem:"center",
    justifyContent:'center',
    bgcolor:'#c9c9c9ff',
    my:10
}


export default function Hero(){
  return (
    // <ThemeProvider theme={createHeroTheme}>
        <Stack sx={{ bgcolor:'#c9c9c9ff' , ...main}}>

            <AppBar elevation={10} position="static" sx={{bgcolor:'#aeaeaeff' , border:'1px solid #aeaeaeff', position:'sticky' }} >

                <Toolbar sx={{ display:'flex', alignItems:'center', justifyContent:'center' }}>

                    <Typography variant='h5' sx={{width:'30%'}}> &lt; Abdullah Hassan &gt;</Typography>

                    <Box sx={{ display:'flex', width:'100%' , alignItems:'center', justifyContent:'flex-end' , gap:{xs:1.5 , md:5} }}>

                        <Button sx={{color:'#000'}}>About</Button>
                        <Button sx={{color:'#000'}}>Skill</Button>
                        <Button sx={{color:'#000'}}>Work</Button>
                        <Button sx={{color:'#000'}}>Experience</Button>
                        <Button sx={{color:'#000'}}>Contact</Button>
                        <Button sx={{color:'#000' , ...pdf}}>Resume (PDF)</Button>

                    </Box>

                </Toolbar>

            </AppBar>

            <Box sx={{...hero_style}}>
                <Box sx={{width:'50vw', height:'100%', p:5, bgcolor:"#E6E6E6" } }>
                    <Paper elevation={10} sx={{p:{xs:0 , md:3} , gap:2, display:'flex', flexDirection:'column', alignItems:"flex-start", justifyContent:"center"}}>                    
                        <Typography sx={{fontWeight:600}} variant='h4'>Hi there!</Typography>
                        <Typography sx={{fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', gap:2}} variant='h3'>I'M <Typography variant='h3' sx={{color:'#FFC045', fontWeight:700}}>ABDULLAH</Typography></Typography>
                        <Typography variant='h6' sx={{bgcolor:'#FFC045', p:0.5, borderRadius:1}}>WEB-DEVELOPER</Typography>

                            <Typography sx={{textAlign:'justify', fontSize:15}} variant='h6'>A high-impact front-end 
                                web developer transforms business 
                                requirements into user-centric 
                                digital interfaces.The role focuses 
                                on delivering seamless user journeys, 
                                benchmarks, and ensuring cross-platform consistency.
                            </Typography>

                        <Button sx={{bgcolor:'#FFC045', borderRadius:4, color:'#000'}}>Contact Me</Button>
                    </Paper>
                </Box>

                <Box sx={{width:'50vw' , height:'100%'}} component={'img'} src={ "" }>
                    
                </Box>
            </Box>


        </Stack>
    // </ThemeProvider>
  );
}

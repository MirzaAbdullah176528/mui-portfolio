'use client'
import About from './about/page'
import Hero from './hero-section/page'
import { Box } from '@mui/material'
import Resume from './resume/page'
import Portfolio from './portfolio/page'



export default function Home(){

      return(
      <div style={{background:'#c9c9c9ff'}}>
       <Hero />
       
       <Box>
       <About />
       </Box>

       <Box>
        <Resume/>
       </Box>

       <Box>
        <Portfolio />
       </Box>

      </div>
      )
}
'use client'
import { Box } from "@mui/material"
import ResumeMenu from "../resume menu/page"
import {Paper} from "@mui/material"
import Heading from "../heading/page"



type funcProbs = {MenuActive:String , headingText:String , remainingDesgin:any , height:any}
export default function Skeleton({MenuActive , headingText , remainingDesgin , height }:funcProbs){
    return(
        <Box sx={{width:'100%', 
            // height:, 
            bgcolor:'#c9c9c9ff',
            color:'#000', 
            display:'flex', 
            alignItems:'center', 
            justifyContent:'center',
            my:20
            }}>

            <Box width={'20vw'} sx={{height:'100%'}}>
                {< ResumeMenu height={height} Name={MenuActive}/>}  
            </Box>


            <Box sx={{width:'80vw',
                height:{height} , 
                display:'flex', 
                alignItems:'center', 
                justifyContent:'space-between', 
                flexDirection:'column' ,
                gap:2}} >

                <Paper sx={{width:'60vw', 
                            borderRadius:1,
                            mb:5}} elevation={4}>

                    {<Heading Name={headingText}/>}
                </Paper>

                {remainingDesgin}

            </Box>
        
        </Box>
    )
}
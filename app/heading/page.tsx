'use client'
import { Typography } from "@mui/material"

type Headingprops = {Name:String}
export default function Heading({Name}:Headingprops){
    return(
        <Typography variant="h1" sx={{border:'1px solid black',
                                p:3, borderRadius:1, 
                                fontSize:50, 
                                fontWeight:700, 
                                letterSpacing:8 , 
                                display:'flex', 
                                alignItems:'center', 
                                justifyContent:'center', 
                                bgcolor:'#E6E6E6',
                                }} >{Name}</Typography>

    )
}
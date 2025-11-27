'use client'

import {Box} from "@mui/material";
import {Typography} from "@mui/material";
import {Paper} from "@mui/material";
import Skeleton from "../skeleton/page";
import { Opacity } from "@mui/icons-material";


const eduPlace = {
    bgcolor:'#FFC045',
    width:'fit-content',
    p:0.5,
    my:1,
    borderRadius:5,
    color:'#000000',
    opacity:0.9,
    fontSize:20,
    fontWeight:600
}

const paperStyle = {
    display:'flex',
    alignItems:'flex-start',
    justifyContent:'center',
    flexDirection:'column',
    width:"20vw",
    p:2,
    bgcolor:'#E6E6E6',
    // height:
    gap:2,
    mx:2,
    my:1
}


type papersProps = {place:String , role:String , discription:String}

function Papers({place , role , discription}:papersProps){
    return(
        <Paper elevation={10} sx={{...paperStyle, bgcolor:'#c9c9c9ff'}}>
            <Typography variant="h5" sx={{...eduPlace}}>{role}</Typography>
            <Typography variant="inherit" sx={{textAlign:'left'}}>{discription}</Typography>
        </Paper>
    )
}

function remaining(){
    return(
        <Box sx={{width:'60vw', height:'auto'}}>

            <Box>
                <Typography variant="h4" sx={{fontWeight:700 , width:'100%', mx:2}}>Education</Typography>
                <Box>
                    <Box sx={{display:'flex', alignItems:'center', justifyContent:'center'}}>
                        { <Papers place="Cresent School" role="Matriculation studies" 

                        discription="Matriculation (Science Group)
                        | 2022 [Cresent School] Achieved [75 Percentage] with a
                        focus on Physics, Mathematics, and 
                        Computer Science." />}

                        { <Papers place="Concordia Collage" role="Intermidiate studies" 

                        discription="Inter (Science Group)
                        | 2024-Present Cocordia Collage Achieved 75 Percentage with a
                        focus on Statistics, Mathematics, and 
                        Computer Science." />}

                        { <Papers place="Cresent School" role="Matriculation studies" 

                        discription="Matriculation (Science Group)
                        | 2022 [Cresent School] Achieved [75 Percentage] with a
                        focus on Physics, Mathematics, and 
                        Computer Science." />}
                    </Box>
                </Box>  
                <Box>

                    <Typography variant="h4" sx={{fontWeight:700 , width:'100%', mx:2}}>Education</Typography>
                    <Box sx={{display:'flex', alignItems:'center', justifyContent:'center'}}>
                        { <Papers place="Cresent School" role="Matriculation studies" 

                        discription="Matriculation (Science Group)
                        | 2022 [Cresent School] Achieved [75 Percentage] with a
                        focus on Physics, Mathematics, and 
                        Computer Science. " />}

                        { <Papers place="Cresent School" role="Matriculation studies" 

                        discription="Matriculation (Science Group)
                        | 2022 [Cresent School] Achieved [75 Percentage] with a
                        focus on Physics, Mathematics, and 
                        Computer Science. " />}

                        { <Papers place="Cresent School" role="Matriculation studies" 

                        discription="Matriculation (Science Group)
                        | 2022 [Cresent School] Achieved [75 Percentage] with a
                        focus on Physics, Mathematics, and 
                        Computer Science." />}
                    </Box>
                </Box>

            </Box>

            <Box>
                
            </Box>

        </Box>
    )
}

export default function Resume(){
    return(
        <Skeleton MenuActive='RESUME' headingText="RESUME" height={720} remainingDesgin={remaining()}/>
    )
}
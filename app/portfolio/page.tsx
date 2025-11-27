import Skeleton from "../skeleton/page";
import { Box } from "@mui/material";
import { Typography } from "@mui/material";
import { Paper } from "@mui/material";
import {AppBar} from "@mui/material";
import {Toolbar} from "@mui/material";
import {Button} from "@mui/material";
import React from 'react';
import PortfolioShowcase from "../cards/page";




function remainingDesgin(){
    return(
        <Box>
            {<PortfolioShowcase />}
        </Box>

    )

}

export default function Portfolio(){
    return(
    <Skeleton MenuActive='PORTFOLIO' headingText='PORTFOLIO' remainingDesgin={remainingDesgin()} height={800} />
    )
}
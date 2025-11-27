import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  Stack, 
  Chip, 
  IconButton, 
  Button, 
  Tooltip 
} from '@mui/material';
import { 
  GitHub as GitHubIcon, 
  Launch as LaunchIcon, 
  Code as CodeIcon
} from '@mui/icons-material';


const THEME_COLOR = '#FFC045'; 
const BG_COLOR = '#c9c9c9';    
const TEXT_COLOR = '#000000';  

type cardprops = { imgLink:any, name:any, description:any, projectLink:any, repoLink:any, category:any }
const ProjectCard = ({ imgLink, name, description, projectLink, repoLink, category }:cardprops) => {
  return (
    <Card 
      sx={{ 
        width: '100%',
        backgroundColor: BG_COLOR,
        borderRadius: '16px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        position: 'relative',
        transition: 'all 0.3s ease',
        border: `1px solid transparent`,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: THEME_COLOR,
          boxShadow: `0 10px 20px -10px ${THEME_COLOR}`,
          '& .action-overlay': { opacity: 1, transform: 'translateY(0)' }
        }
      }}
    >
        
      <Box sx={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
        <CardMedia
          component="img"
          image={imgLink}
          alt={name}
          sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        
        
        <Chip 
          label={category === 'logic' ? 'Technical' : 'Design'} 
          size="small"
          sx={{
            position: 'absolute', top: 10, right: 10,
            backgroundColor: THEME_COLOR, color: TEXT_COLOR,
            fontWeight: 'bold', fontSize: '0.70rem'
          }}
        />


        <Box 
          className="action-overlay"
          sx={{
            position: 'absolute', bottom: 0, left: 0, width: '100%',
            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
            padding: 2, display: 'flex', justifyContent: 'flex-end', gap: 1,
            opacity: 0, transform: 'translateY(20px)', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <Tooltip title="View Code">
            <IconButton href={repoLink} target="_blank" size="small" sx={{ backgroundColor: 'white', '&:hover': { backgroundColor: THEME_COLOR } }}>
              <GitHubIcon fontSize="small" sx={{ color: TEXT_COLOR }} />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained" size="small" href={projectLink} target="_blank" endIcon={<LaunchIcon fontSize="small" />}
            sx={{ backgroundColor: THEME_COLOR, color: TEXT_COLOR, fontWeight: 'bold', textTransform: 'none', '&:hover': { backgroundColor: '#ffb300' } }}
          >
            Visit Site
          </Button>
        </Box>
      </Box>


      <CardContent sx={{ flexGrow: 1, p: 2, pb: '16px !important' }}>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
           <CodeIcon sx={{ color: '#555', fontSize: 22, mt: 0.3 }} />
           <Box>
            <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 700, color: TEXT_COLOR, lineHeight: 1.2, mb: 0.5 }}>
              {name}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.85rem', color: '#444', lineHeight: 1.4 }}>
              {description}
            </Typography>
           </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};


export default function PortfolioGrid() {
  const [filter, setFilter] = useState('all');


  
  const projects = [
   
    
    {
      id: 1, category: 'logic',
      name: "Distributed Task Queue",
      description: "High-perf scheduler using Redis & Node.js.",
      imgLink: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=800&q=80",
      projectLink: "#", repoLink: "#"
    },
    {
      id: 2, category: 'logic',
      name: "AI Fraud Detection API",
      description: "Python Flask API with ML integration.",
      imgLink: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80",
      projectLink: "#", repoLink: "#"
    },
    {
      id: 3, category: 'logic',
      name: "Real-time Socket Server",
      description: "Handling 10k+ concurrent connections.",
      imgLink: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      projectLink: "#", repoLink: "#"
    },
    
    {
      id: 4, category: 'design',
      name: "Neo-Brutalism Store",
      description: "Trendy layout with stark contrasts.",
      imgLink: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      projectLink: "#", repoLink: "#"
    },
    {
      id: 5, category: 'design',
      name: "3D Product Configurator",
      description: "Interactive Three.js visualizer.",
      imgLink: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
      projectLink: "#", repoLink: "#"
    },
    {
      id: 6, category: 'design',
      name: "Animated UI Kit",
      description: "Framer Motion library for React.",
      imgLink: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      projectLink: "#", repoLink: "#"
    }
  ];

  const displayedProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <Box sx={{ width: '100%', maxWidth: 1400, mx: 'auto', p: 1 }}>
      
        <Stack 
        direction="row" 
        spacing={{ xs: 2, sm: 5 }} 
        justifyContent="center" 
        sx={{ mb: 8, flexWrap: 'wrap', gap: 1 }}
      >
        {[
          { label: 'ALL PROJECTS', value: 'all' },
          { label: 'TECHNICAL SOLUTIONS', value: 'logic' },
          { label: 'CLIENT-SIDE APPS', value: 'design' }
        ].map((tab) => (
          <Typography
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            sx={{
              fontWeight: 'bold',
              fontSize: { xs: '0.8rem', sm: '1rem' },
              cursor: 'pointer',
              textTransform: 'uppercase',
              borderBottom: filter === tab.value ? `3px solid ${TEXT_COLOR}` : '3px solid transparent',
              color: filter === tab.value ? TEXT_COLOR : '#666',
              transition: 'all 0.2s',
              '&:hover': { color: TEXT_COLOR }
            }}
          >
            {tab.label}
          </Typography>
        ))}
      </Stack>

      <Grid container spacing={4} justifyContent="center">
        {displayedProjects.map((project) => (
          <Grid item xs={12} sm={6} md={4} key={project.id}>
            <ProjectCard {...project} />
          </Grid>
        ))}
      </Grid>

    </Box>
  );
}
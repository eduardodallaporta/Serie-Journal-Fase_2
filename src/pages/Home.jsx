import { Box, Paper, Typography } from '@mui/material'

export default function Home() {
  return (
    <Box>
      <Paper elevation={6} sx={{ p: 4, borderRadius: 3, textAlign: 'center', backgroundColor: '#fff' }}>
        <Typography variant="h3" sx={{ mb: 1, fontFamily: 'Georgia, serif', color: '#5b21b6' }}>
          Página Inicial
        </Typography>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Bem-vindo ao projeto CRUD de séries!
        </Typography>
        <Typography>
          Gerencie séries assistidas de uma forma fácil e intuitiva.
        </Typography>
      </Paper>
    </Box>
  )
}

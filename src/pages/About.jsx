import { Paper, Typography } from '@mui/material'

export default function About() {
  return (
    <Paper elevation={6} sx={{ p: 4, borderRadius: 3, backgroundColor: '#fff' }}>
      <Typography variant="h4" sx={{ mb: 2, color: '#5b21b6' }}>Sobre o Projeto</Typography>
      <Typography sx={{ mb: 1 }}>
        Este é um projeto de gerenciamento de séries assistidas desenvolvido com React para a disciplina Desenvolvimento de Sistemas Frontend.
      </Typography>
      <Typography>
        Nesta fase, a aplicação utiliza React Router, Material UI, Axios e consome uma API REST para realizar as operações de CRUD.
      </Typography>
    </Paper>
  )
}

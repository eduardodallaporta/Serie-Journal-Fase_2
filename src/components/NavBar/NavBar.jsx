import { AppBar, Toolbar, Typography, Stack, Button } from '@mui/material'
import { Link, useLocation } from 'react-router-dom'

const LinkBtn = ({ to, label }) => {
  const { pathname } = useLocation()
  const active = pathname === to
  return (
    <Button
      component={Link}
      to={to}
      variant={active ? 'contained' : 'outlined'}
      color={active ? 'secondary' : 'inherit'}
      size="small"
      sx={{ textTransform: 'none', borderRadius: 999 }}
    >
      {label}
    </Button>
  )
}

export default function NavBar() {
  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ mb: 2, py: .5 }}>
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mr: 2 }}>🎬 Series Journal</Typography>
        <Stack direction="row" spacing={1}>
          <LinkBtn to="/" label="Home" />
          <LinkBtn to="/sobre" label="Sobre" />
          <LinkBtn to="/cadastrar" label="Cadastrar" />
          <LinkBtn to="/series" label="Lista de séries" />
        </Stack>
      </Toolbar>
    </AppBar>
  )
}

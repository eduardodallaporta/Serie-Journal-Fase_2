import { useEffect, useState } from 'react'
import { listSeries, deleteSerie } from '../api/series.service'
import { Grid, Paper, Typography, IconButton, Stack, TextField, Button } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { useNavigate } from 'react-router-dom'

export default function SeriesListPage() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const load = async () => {
    setLoading(true)
    try {
      const data = await listSeries(q)
      setItems(data || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <Paper elevation={6} sx={{ p: 3, borderRadius: 3, backgroundColor: '#fff' }}>
      <Typography variant="h4" sx={{ mb: 2, textAlign: 'center', color: '#5b21b6' }}>Lista de séries</Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 2 }}>
        <TextField
          size="small"
          fullWidth
          placeholder="Buscar por título ou categoria..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Button variant="outlined" onClick={load}>Buscar</Button>
        <Button variant="contained" onClick={() => navigate('/cadastrar')}>Cadastrar nova série</Button>
      </Stack>

      {loading ? (
        <Typography>Carregando...</Typography>
      ) : (
        <Grid container spacing={2}>
          {items.map((serie) => (
            <Grid item key={serie.id} xs={12} sm={6} md={4}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="h6" sx={{ mb: 1 }}>{serie.titulo}</Typography>
                <Typography variant="body2"><b>Número de temporadas:</b> {serie.temporadas}</Typography>
                <Typography variant="body2"><b>Data de Lançamento da Temporada:</b> {serie.dataLancamento}</Typography>
                <Typography variant="body2"><b>Diretor:</b> {serie.diretor}</Typography>
                <Typography variant="body2"><b>Produtora:</b> {serie.produtora}</Typography>
                <Typography variant="body2"><b>Categoria:</b> {serie.categoria}</Typography>
                <Typography variant="body2"><b>Data em que assistiu:</b> {serie.dataAssistiu}</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <IconButton size="small" color="primary" onClick={() => navigate(`/series/${serie.id}/editar`)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error" onClick={async () => {
                    if (confirm('Confirmar exclusão?')) {
                      await deleteSerie(serie.id)
                      await load()
                    }
                  }}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Paper>
  )
}

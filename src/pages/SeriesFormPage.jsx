import { useEffect, useState } from 'react'
import { TextField, Paper, Typography, Grid, Stack, Button } from '@mui/material'
import { createSerie, getSerie, updateSerie } from '../api/series.service'
import { useNavigate, useParams } from 'react-router-dom'

const empty = {
  titulo: '',
  temporadas: '',
  dataLancamento: '',
  diretor: '',
  produtora: '',
  categoria: '',
  dataAssistiu: ''
}

export default function SeriesFormPage({ mode = 'create' }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = mode === 'edit'
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const load = async () => {
      if (isEdit && id) {
        const s = await getSerie(id)
        setData(s)
      }
    }
    load()
  }, [isEdit, id])

  const set = (name) => (e) => {
    setData((p) => ({ ...p, [name]: e.target.value }))
    setErrors((p) => ({ ...p, [name]: '' }))
  }

  const validate = () => {
    const e = {}
    if (!data.titulo.trim()) e.titulo = 'Informe o título'
    if (!String(data.temporadas).trim() || Number(data.temporadas) <= 0) e.temporadas = 'Informe um número válido'
    if (!data.dataLancamento) e.dataLancamento = 'Informe a data'
    if (!data.diretor.trim()) e.diretor = 'Informe o diretor'
    if (!data.produtora.trim()) e.produtora = 'Informe a produtora'
    if (!data.categoria.trim()) e.categoria = 'Informe a categoria'
    if (!data.dataAssistiu) e.dataAssistiu = 'Informe a data em que assistiu'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (evt) => {
    evt.preventDefault()
    if (!validate()) return

    if (isEdit) {
      await updateSerie({ ...data, id })
      alert('Série atualizada!')
    } else {
      await createSerie(data)
      alert('Série cadastrada!')
    }
    navigate('/series')
  }

  return (
    <Paper elevation={6} sx={{ p: 3, borderRadius: 3, backgroundColor: '#fff' }}>
      <Typography variant="h4" sx={{ textAlign: 'center', color: '#5b21b6', mb: 2 }}>
        {isEdit ? 'Editar série' : 'Cadastrar série'}
      </Typography>

      <form onSubmit={onSubmit} noValidate>
        <Grid container spacing={2}>
          <Grid item xs={12}><TextField label="Título *" fullWidth value={data.titulo} onChange={set('titulo')} error={!!errors.titulo} helperText={errors.titulo} /></Grid>
          <Grid item xs={12} sm={6}><TextField label="Número de Temporadas *" type="number" fullWidth value={data.temporadas} onChange={set('temporadas')} error={!!errors.temporadas} helperText={errors.temporadas} /></Grid>
          <Grid item xs={12} sm={6}><TextField label="Data de Lançamento da Temporada *" type="date" fullWidth InputLabelProps={{ shrink: true }} value={data.dataLancamento} onChange={set('dataLancamento')} error={!!errors.dataLancamento} helperText={errors.dataLancamento} /></Grid>
          <Grid item xs={12} sm={6}><TextField label="Diretor *" fullWidth value={data.diretor} onChange={set('diretor')} error={!!errors.diretor} helperText={errors.diretor} /></Grid>
          <Grid item xs={12} sm={6}><TextField label="Produtora *" fullWidth value={data.produtora} onChange={set('produtora')} error={!!errors.produtora} helperText={errors.produtora} /></Grid>
          <Grid item xs={12} sm={6}><TextField label="Categoria *" fullWidth value={data.categoria} onChange={set('categoria')} error={!!errors.categoria} helperText={errors.categoria} /></Grid>
          <Grid item xs={12} sm={6}><TextField label="Data em que assistiu *" type="date" fullWidth InputLabelProps={{ shrink: true }} value={data.dataAssistiu} onChange={set('dataAssistiu')} error={!!errors.dataAssistiu} helperText={errors.dataAssistiu} /></Grid>
        </Grid>

        <Stack direction="row" spacing={1} sx={{ mt: 2, justifyContent: 'flex-end' }}>
          <Button variant="outlined" onClick={() => navigate('/series')}>Cancelar</Button>
          <Button type="submit" variant="contained">Salvar</Button>
        </Stack>
      </form>
    </Paper>
  )
}

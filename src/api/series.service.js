import { api } from './client'

export async function listSeries(query='') {
  const url = query ? `/series?q=${encodeURIComponent(query)}` : '/series'
  const { data } = await api.get(url)
  return data
}

export async function getSerie(id) {
  const { data } = await api.get(`/series/${id}`)
  return data
}

export async function createSerie(payload) {
  const { data } = await api.post('/series', payload)
  return data
}

export async function updateSerie(payload) {
  const { data } = await api.put('/series', payload)
  return data
}

export async function deleteSerie(id) {
  const { data } = await api.delete(`/series/${id}`)
  return data
}

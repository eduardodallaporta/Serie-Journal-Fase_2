import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, Container } from '@mui/material'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CssBaseline />
    <BrowserRouter>
      <Container maxWidth="lg" className="main-content">
        <App />
      </Container>
    </BrowserRouter>
  </React.StrictMode>
)

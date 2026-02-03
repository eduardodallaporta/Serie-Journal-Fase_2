import { render, screen } from '@testing-library/react'
import Home from '../pages/Home.jsx'
import { describe, it, expect } from 'vitest'

describe('Home', () => {
  it('renders heading and description', () => {
    render(<Home />)
    expect(screen.getByText(/Página Inicial/i)).toBeInTheDocument()
    expect(screen.getByText(/CRUD de séries/i)).toBeInTheDocument()
  })
})

import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from './App'

describe('App Component', () => {
  it('renders the application heading and version', () => {
    render(<App />)
    expect(screen.getByText(/Cloud Computing CI\/CD Demo/i)).toBeInTheDocument()
    expect(screen.getByTestId('release-version')).toHaveTextContent(/Version:/i)
  })

  it('increments the counter when clicked', () => {
    render(<App />)
    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Deployments Tested: 0')
    fireEvent.click(button)
            expect(button).toHaveTextContent('Deployments Tested: 1')
  })
})

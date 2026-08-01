import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CustomCursor from './CustomCursor'

describe('CustomCursor', () => {
  it('renders without crashing', () => {
    const { container } = render(<CustomCursor />)
    expect(container.firstChild).toBeTruthy()
  })
})

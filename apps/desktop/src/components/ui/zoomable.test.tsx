import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Zoomable } from './zoomable'

afterEach(cleanup)

describe('Zoomable', () => {
  it('gives the full-view stage non-zero flex space inside the fixed-height dialog', () => {
    render(
      <Zoomable label="Open diagram" overlay={<div data-testid="overlay">Expanded diagram</div>}>
        <div>Inline diagram</div>
      </Zoomable>
    )

    fireEvent.click(screen.getByTitle('Open diagram'))

    const dialog = screen.getByRole('dialog')
    const body = dialog.firstElementChild
    const stage = screen.getByTestId('overlay').parentElement?.parentElement?.parentElement

    expect(body?.classList.contains('flex-1')).toBe(true)
    expect(stage?.classList.contains('flex-1')).toBe(true)
  })
})

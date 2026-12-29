// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import App from '../src/App.jsx'

beforeAll(() => {
  // jsdom does not implement modal dialogs.
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event('close')) }
})
afterEach(cleanup)

const loadAndValidate = async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Sample data' }))
  await user.click(screen.getByRole('button', { name: 'Validate' }))
  await screen.findByRole('heading', { name: 'Results' })
  return user
}

describe('App', () => {
  it('starts empty with Validate disabled', () => {
    render(<App />)
    expect(screen.getByText('No results yet')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Validate' }).disabled).toBe(true)
  })
  it('validates, filters, searches and clears', async () => {
    const user = await loadAndValidate()
    expect(screen.getByRole('status').textContent).toContain('Checked 8. 3 need attention.')
    await user.click(screen.getByRole('button', { name: /^Invalid/ }))
    expect(within(screen.getByRole('table')).getAllByRole('row')).toHaveLength(3)
    await user.type(screen.getByRole('searchbox'), 'zzz')
    expect(screen.getByText('No matching results')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Clear' }))
    expect(screen.getByText('No results yet')).toBeTruthy()
  })
  it('opens and closes details, and marks stale results', async () => {
    const user = await loadAndValidate()
    await user.click(within(screen.getByRole('table')).getByRole('button', { name: 'View details for line 1' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Industry (NIC) code')).toBeTruthy()
    await user.click(within(dialog).getByRole('button', { name: 'Close details' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    await user.type(screen.getByLabelText('Identifiers'), '\nx')
    expect(screen.getByText(/The input has changed/)).toBeTruthy()
  })
  it('blocks more than 500 lines', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByLabelText('Identifiers'))
    await user.paste(Array(501).fill('AAA-1234').join('\n'))
    expect(screen.getByRole('alert').textContent).toContain('Remove 1 line')
    expect(screen.getByRole('button', { name: 'Validate' }).disabled).toBe(true)
  })
})

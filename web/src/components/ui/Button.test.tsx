import { ArrowRight, Plus } from 'lucide-react'
import { render, screen } from '@testing-library/react'

import Button from './Button'

describe('Button', () => {
  test('renders primary medium button by default', () => {
    render(<Button>Gui tin nhan</Button>)

    expect(screen.getByRole('button', { name: 'Gui tin nhan' })).toHaveClass('bg-[#3a44ec]')
    expect(screen.getByRole('button', { name: 'Gui tin nhan' })).toHaveClass('h-12')
  })

  test('renders left and right icons when provided', () => {
    render(
      <Button leftIcon={Plus} rightIcon={ArrowRight}>
        Tao moi
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Tao moi' }).querySelectorAll('svg')).toHaveLength(2)
  })

  test('keeps disabled attribute when disabled', () => {
    render(<Button disabled>Tam khoa</Button>)

    expect(screen.getByRole('button', { name: 'Tam khoa' })).toBeDisabled()
  })

  test('renders icon size button accessibly', () => {
    render(<Button aria-label="Mo tuy chon" leftIcon={Plus} size="icon" />)

    expect(screen.getByRole('button', { name: 'Mo tuy chon' })).toHaveClass('w-10')
  })
})

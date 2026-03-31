import { render, screen } from '@testing-library/react'

import Sidebar from './Sidebar'

describe('Sidebar', () => {
  test('renders MB logo in the sidebar header', () => {
    render(
      <Sidebar
        activeConversationId="conv-1"
        conversations={[]}
        onCreateConversation={() => {}}
        onSelectConversation={() => {}}
        onToggleQuickQuery={() => {}}
        quickQueryEnabled
      />,
    )

    expect(screen.getByRole('img', { name: 'MB logo' })).toBeInTheDocument()
  })
})

export function formatConversationTitle(content: string) {
  const trimmed = content.trim()

  return trimmed.slice(0, 40) || 'Hội thoại mới'
}

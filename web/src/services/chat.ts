import type { Attachment, Conversation, Message } from '../types/chat'

export type SendMessageInput = {
  conversationId: string
  message: string
  quickQueryEnabled: boolean
  attachments: Attachment[]
}

export interface ChatAdapter {
  getInitialConversations(): Promise<Conversation[]>
  createConversation(): Promise<Conversation>
  sendMessage(input: SendMessageInput): Promise<Message>
}

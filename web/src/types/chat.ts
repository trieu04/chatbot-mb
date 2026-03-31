export type MessageRole = 'user' | 'assistant'

export type Attachment = {
  id: string
  name: string
  size: number
  type: string
  file: File
}

export type Message = {
  id: string
  role: MessageRole
  content: string
  createdAt: string
}

export type Conversation = {
  id: string
  title: string
  createdAt: string
  updatedAt: string
  messages: Message[]
}

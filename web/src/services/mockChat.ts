import { createId } from '../lib/ids'
import type { ChatAdapter, SendMessageInput } from './chat'
import type { Conversation } from '../types/chat'

function createTimestamp(offsetMinutes = 0) {
  return new Date(Date.now() - offsetMinutes * 60_000).toISOString()
}

function delay(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function createSeedConversation(
  title: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  offsetMinutes: number,
): Conversation {
  const createdAt = createTimestamp(offsetMinutes)

  return {
    id: createId('conv'),
    title,
    createdAt,
    updatedAt: createdAt,
    messages: messages.map((message, index) => ({
      id: createId('msg'),
      role: message.role,
      content: message.content,
      createdAt: createTimestamp(Math.max(offsetMinutes - index, 0)),
    })),
  }
}

const seededConversations: Conversation[] = [
  createSeedConversation(
    'Chỉ tiêu CASA tháng này',
    [
      { role: 'user', content: 'Tổng hợp chỉ tiêu CASA tháng này cho khối KHCN.' },
      {
        role: 'assistant',
        content: 'Đã tổng hợp nhanh chỉ tiêu CASA. Bạn có thể tiếp tục hỏi theo vùng hoặc chi nhánh.',
      },
    ],
    45,
  ),
  createSeedConversation(
    'Danh sách chi nhánh khu vực Bắc',
    [
      { role: 'user', content: 'Cho tôi danh sách chi nhánh khu vực Bắc.' },
      {
        role: 'assistant',
        content: 'Đã nhận yêu cầu danh sách chi nhánh khu vực Bắc. Có thể bổ sung file để tra cứu theo danh sách.',
      },
    ],
    30,
  ),
  createSeedConversation(
    'Top RM có tăng trưởng tốt',
    [{ role: 'assistant', content: 'Sẵn sàng tra cứu top RM có tăng trưởng tốt khi bạn gửi câu hỏi chi tiết.' }],
    15,
  ),
]

class MockChatAdapter implements ChatAdapter {
  async getInitialConversations() {
    return seededConversations
  }

  async createConversation() {
    const createdAt = new Date().toISOString()

    return {
      id: createId('conv'),
      title: 'Hội thoại mới',
      createdAt,
      updatedAt: createdAt,
      messages: [],
    }
  }

  async sendMessage({ message, quickQueryEnabled, attachments }: SendMessageInput) {
    await delay(500)

    // Use a deterministic token so the error state can be verified manually.
    if (message.includes('__mock_error__')) {
      throw new Error('Không thể xử lý yêu cầu mô phỏng')
    }

    const attachmentSuffix =
      attachments.length > 0
        ? ` Tệp đã chọn: ${attachments.map((attachment) => attachment.name).join(', ')}.`
        : ''

    return {
      id: createId('msg'),
      role: 'assistant' as const,
      content: quickQueryEnabled
        ? `Đã tra cứu nhanh cho câu hỏi: ${message}.${attachmentSuffix}`
        : `Đã tiếp nhận yêu cầu: ${message}.${attachmentSuffix}`,
      createdAt: new Date().toISOString(),
    }
  }
}

export const mockChatAdapter = new MockChatAdapter()

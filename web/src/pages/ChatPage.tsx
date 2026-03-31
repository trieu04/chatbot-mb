import { Ellipsis } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'

import AppShell from '../components/AppShell'
import ChatComposer from '../components/ChatComposer'
import EmptyState from '../components/EmptyState'
import MessageList from '../components/MessageList'
import Sidebar from '../components/Sidebar'
import Button from '../components/ui/Button'
import { formatConversationTitle } from '../lib/format'
import { createId } from '../lib/ids'
import { mockChatAdapter } from '../services/mockChat'
import type { Attachment, Conversation, Message } from '../types/chat'

function appendMessage(
  conversations: Conversation[],
  conversationId: string,
  message: Message,
  nextTitle?: string,
) {
  return conversations
    .map((conversation) => {
      if (conversation.id !== conversationId) {
        return conversation
      }

      return {
        ...conversation,
        title: nextTitle ?? conversation.title,
        updatedAt: message.createdAt,
        messages: [...conversation.messages, message],
      }
    })
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
}

function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversationId, setActiveConversationId] = useState<string>('')
  const [quickQueryEnabled, setQuickQueryEnabled] = useState(true)
  const [composerText, setComposerText] = useState('')
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([])
  const [isSending, setIsSending] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadInitialConversations() {
      const initialConversations = await mockChatAdapter.getInitialConversations()

      if (cancelled) {
        return
      }

      setConversations(initialConversations)
      setActiveConversationId(initialConversations[0]?.id ?? '')
    }

    void loadInitialConversations()

    return () => {
      cancelled = true
    }
  }, [])

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeConversationId) ?? null,
    [activeConversationId, conversations],
  )

  async function handleCreateConversation() {
    const conversation = await mockChatAdapter.createConversation()

    setConversations((currentConversations) => [conversation, ...currentConversations])
    setActiveConversationId(conversation.id)
    setComposerText('')
    setPendingAttachments([])
    setErrorMessage('')
  }

  function handleConversationSelect(conversationId: string) {
    setActiveConversationId(conversationId)
    setErrorMessage('')
  }

  function handleAttachmentsChange(fileList: FileList | null) {
    if (!fileList) {
      setPendingAttachments([])
      return
    }

    setPendingAttachments(
      Array.from(fileList).map((file) => ({
        id: createId('attachment'),
        name: file.name,
        size: file.size,
        type: file.type,
        file,
      })),
    )
  }

  async function handleSendMessage() {
    if (!activeConversation) {
      return
    }

    const trimmedMessage = composerText.trim()

    if (!trimmedMessage && pendingAttachments.length === 0) {
      return
    }

    setErrorMessage('')
    setIsSending(true)

    const userMessage: Message = {
      id: createId('msg'),
      role: 'user',
      content: trimmedMessage || 'Tai len tep du lieu',
      createdAt: new Date().toISOString(),
    }

    const nextTitle =
      activeConversation.title === 'Hoi thoai moi'
        ? formatConversationTitle(trimmedMessage)
        : activeConversation.title

    setConversations((currentConversations) =>
      appendMessage(currentConversations, activeConversation.id, userMessage, nextTitle),
    )

    try {
      const assistantMessage = await mockChatAdapter.sendMessage({
        conversationId: activeConversation.id,
        message: trimmedMessage,
        quickQueryEnabled,
        attachments: pendingAttachments,
      })

      setConversations((currentConversations) =>
        appendMessage(currentConversations, activeConversation.id, assistantMessage),
      )
      setComposerText('')
      setPendingAttachments([])
      setErrorMessage('')
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Da xay ra loi khong xac dinh')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <AppShell
      sidebar={
        <Sidebar
          activeConversationId={activeConversationId}
          conversations={conversations}
          onCreateConversation={() => void handleCreateConversation()}
          onSelectConversation={handleConversationSelect}
          onToggleQuickQuery={() => setQuickQueryEnabled((current) => !current)}
          quickQueryEnabled={quickQueryEnabled}
        />
      }
      utility={
        <Button
          aria-label="Mở thêm tùy chọn"
          className="hover:bg-white/70"
          leftIcon={Ellipsis}
          size="icon"
          variant="ghost"
        >
          <span className="sr-only">Mở thêm tùy chọn</span>
        </Button>
      }
    >
      <div className="flex w-full flex-col justify-between px-5 py-6 md:px-8 lg:px-20 lg:py-6">
        <div className="flex flex-1 flex-col justify-between gap-10">
          <div className="mx-auto flex w-full max-w-[881px] flex-1 flex-col items-start gap-8">
            {activeConversation?.messages.length ? (
              <MessageList errorMessage={errorMessage} messages={activeConversation.messages} />
            ) : (
              <EmptyState />
            )}
          </div>

          <div className="mx-auto w-full max-w-[881px]">
            <ChatComposer
              attachments={pendingAttachments}
              isSending={isSending}
              onAttachmentsChange={handleAttachmentsChange}
              onChange={setComposerText}
              onSubmit={() => void handleSendMessage()}
              value={composerText}
            />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export default ChatPage

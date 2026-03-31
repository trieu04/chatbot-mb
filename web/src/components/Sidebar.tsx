import { ChevronUp, LucideSidebar, MessageSquarePlus } from 'lucide-react'

import logoMb from '../assets/logo-mb.svg'
import Button from './ui/Button'
import type { Conversation } from '../types/chat'

type SidebarProps = {
  conversations: Conversation[]
  activeConversationId: string
  quickQueryEnabled: boolean
  onToggleQuickQuery: () => void
  onCreateConversation: () => void
  onSelectConversation: (conversationId: string) => void
}

function Sidebar({
  conversations,
  activeConversationId,
  quickQueryEnabled,
  onToggleQuickQuery,
  onCreateConversation,
  onSelectConversation,
}: SidebarProps) {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex h-20 items-start justify-between rounded-2xl">
        <div className="flex items-center gap-3">
          <img alt="MB logo" className="h-16 w-auto object-contain" src={logoMb} />
        </div>

        <Button
          aria-label="Đóng menu"
          leftIcon={LucideSidebar}
          size="icon"
          variant="ghost"
        >
          <span className="sr-only">Mở menu tùy chọn</span>
        </Button>
      </div>

      <section className="rounded-lg border border-[#ebebeb] bg-[#fafafa] px-4 py-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-base font-normal text-[#222222]">Chế độ truy vấn nhanh</p>
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#d7d7d7] text-[11px] font-semibold text-[#656565]">
                ?
              </span>
            </div>
          </div>

          <button
            aria-label="Bật tắt truy vấn nhanh"
            aria-pressed={quickQueryEnabled}
            className={`relative h-5 w-[33px] rounded-full border transition ${
              quickQueryEnabled ? 'border-[#3a44ec] bg-[#3a44ec]' : 'border-[#d9d9d9] bg-white'
            }`}
            onClick={onToggleQuickQuery}
            type="button"
          >
            <span
              className={`absolute top-0.5 h-[15px] w-[15px] rounded-full bg-white shadow-sm transition ${
                quickQueryEnabled ? 'left-[15px]' : 'left-0.5'
              }`}
            />
          </button>
        </div>
      </section>

      <Button
        className="justify-center"
        fullWidth
        leftIcon={MessageSquarePlus}
        onClick={onCreateConversation}
        variant="secondary"
      >
        Hội thoại mới
      </Button>

      <section className="min-h-0 flex-1 pt-4">
        <div className="flex items-center justify-between px-2 pb-2">
          <p className="text-base font-bold text-[#222222]">Lịch sử hội thoại</p>
          <Button
            aria-label="Thu gọn lịch sử"
            className="h-8 w-8"
            leftIcon={ChevronUp}
            size="icon"
            variant="ghost"
          >
            <span className="sr-only">Thu gọn lịch sử</span>
          </Button>
        </div>

        <div className="space-y-2 overflow-y-auto lg:max-h-[560px]">
          {conversations.map((conversation) => {
            const isActive = conversation.id === activeConversationId

            return (
              <Button
                className={`justify-between px-4 font-normal text-left shadow-none ${
                  isActive
                    ? 'bg-[#f0f5ff] text-[#222222] hover:bg-[#f0f5ff]'
                    : 'text-[#222222] hover:bg-[#f7f8fb]'
                }`}
                key={conversation.id}
                onClick={() => onSelectConversation(conversation.id)}
                variant="ghost"
                fullWidth
              >
                <span className="truncate grow ">{conversation.title}</span>
                <span className="text-sm text-[#757575]">{conversation.messages.length}</span>
              </Button>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Sidebar

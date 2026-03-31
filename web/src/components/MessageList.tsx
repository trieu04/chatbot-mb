import type { Message } from '../types/chat'

type MessageListProps = {
  messages: Message[]
  errorMessage: string
}

function MessageList({ messages, errorMessage }: MessageListProps) {
  return (
    <div className="flex w-full flex-1 flex-col gap-4 overflow-y-auto pb-4">
      {messages.map((message) => {
        const isUser = message.role === 'user'

        return (
          <article
            className={`max-w-[720px] rounded-[20px] px-5 py-4 shadow-[0_14px_30px_rgba(34,34,34,0.04)] ${
              isUser
                ? 'ml-auto bg-[#f0f5ff] text-[#222222]'
                : 'mr-auto border border-[#ebebeb] bg-white text-[#222222]'
            }`}
            key={message.id}
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#656565]">
              {isUser ? 'Người dùng' : 'Trợ lý'}
            </p>
            <p className="whitespace-pre-wrap text-[15px] leading-6">{message.content}</p>
          </article>
        )
      })}

      {errorMessage ? (
        <div className="rounded-2xl border border-[#ffd2da] bg-[#fff4f7] px-4 py-3 text-sm text-[#b42318]">
          {errorMessage}
        </div>
      ) : null}
    </div>
  )
}

export default MessageList

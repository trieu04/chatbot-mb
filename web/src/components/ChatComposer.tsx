import { Paperclip, SendHorizontal } from 'lucide-react'

import Button from './ui/Button'
import type { Attachment } from '../types/chat'

type ChatComposerProps = {
  value: string
  onChange: (value: string) => void
  attachments: Attachment[]
  onAttachmentsChange: (fileList: FileList | null) => void
  onSubmit: () => void
  isSending: boolean
}

function ChatComposer({
  value,
  onChange,
  attachments,
  onAttachmentsChange,
  onSubmit,
  isSending,
}: ChatComposerProps) {
  const canSubmit = isSending ? false : value.trim().length > 0 || attachments.length > 0

  return (
    <div className="w-full rounded-2xl bg-white">
      <div className="flex min-h-[120px] flex-col gap-3 rounded-2xl border border-[#3a44ec] px-4 py-4 shadow-[0_18px_36px_rgba(58,68,236,0.08)]">
        <textarea
          className="min-h-[44px] w-full resize-none border-none p-0 text-base leading-6 text-[#222222] outline-none placeholder:text-[#afafaf]"
          onChange={(event) => onChange(event.target.value)}
          placeholder="Nhập câu hỏi tra cứu..."
          rows={2}
          value={value}
        />

        {attachments.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {attachments.map((attachment) => (
              <span
                className="inline-flex items-center gap-2 rounded-lg bg-[#f0f5ff] px-3 py-2 text-sm text-[#656565]"
                key={attachment.id}
              >
                <span className="font-medium text-[#3a44ec]">Tệp</span>
                <span>{attachment.name}</span>
              </span>
            ))}
          </div>
        ) : null}

        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#f0f5ff] px-4 text-sm text-[#656565]">
            <Paperclip aria-hidden="true" className="h-4 w-4" />
            <span>Tải tệp dữ liệu</span>
            <input
              className="sr-only"
              multiple
              onChange={(event) => onAttachmentsChange(event.target.files)}
              type="file"
            />
          </label>

          <Button
            aria-label={isSending ? 'Dang gui tin nhan' : 'Gui tin nhan'}
            className="self-end rounded-2xl"
            disabled={!canSubmit}
            leftIcon={SendHorizontal}
            onClick={onSubmit}
            size="icon"
          >
            <span className="sr-only">{isSending ? 'Dang gui tin nhan' : 'Gui tin nhan'}</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ChatComposer

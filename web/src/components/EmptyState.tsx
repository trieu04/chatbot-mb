import logoMb from '../assets/logo-mb.svg'

function EmptyState() {
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <img alt="MB logo" className="h-16 w-16 object-none object-left" src={logoMb} />
      <h1 className="text-[32px] font-bold leading-[1.1] text-black md:text-[40px]">
        Trợ lý tra cứu dữ liệu MB
      </h1>
      <div className="flex w-full items-center gap-3 rounded-lg bg-[linear-gradient(269.79deg,#eb2d4b_-45.29%,#141ed2_101.52%)] px-4 py-4 text-white">
        <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 text-xs font-bold">
          AI
        </div>
        <p className="text-sm font-medium md:text-base">
          Bạn có thể chat ngay để tra cứu thông tin chung, hoặc tải file dữ liệu để tra cứu theo danh sách.
        </p>
      </div>
    </div>
  )
}

export default EmptyState

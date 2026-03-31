import type { ReactNode } from 'react'

type AppShellProps = {
  sidebar: ReactNode
  utility: ReactNode
  children: ReactNode
}

function AppShell({ sidebar, utility, children }: AppShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-4 py-4 text-[#222222] md:px-6 md:py-6">
      <div className="pointer-events-none absolute left-1/2 top-[152px] h-[790px] w-[1137px] -translate-x-1/2 rounded-full bg-[linear-gradient(256.33deg,rgba(235,45,75,0.5)_15.29%,rgba(20,30,210,0.5)_65.48%)] blur-[220px] md:blur-[320px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-32px)] flex-col gap-4 lg:min-h-[1024px] lg:flex-row">
        <aside className="w-full rounded-2xl border border-white/70 bg-white/90 p-4 shadow-[0_24px_64px_rgba(37,57,111,0.08)] backdrop-blur-[40px] lg:w-[327px] lg:flex-none">
          {sidebar}
        </aside>

        <section className="relative flex min-h-[720px] flex-1 flex-col gap-4">
          <div className="flex items-center justify-end px-1 lg:h-6">{utility}</div>

          <div className="flex min-h-[680px] flex-1 rounded-2xl border border-white/70 bg-white/90 shadow-[0_24px_64px_rgba(37,57,111,0.08)] backdrop-blur-[40px] lg:min-h-[928px]">
            {children}
          </div>
        </section>
      </div>
    </main>
  )
}

export default AppShell

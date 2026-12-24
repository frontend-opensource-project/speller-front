'use client'

import { AD_FREE } from '../config/feature'
import { cn } from '../lib/tailwind-merge'
import { FooterGeniee } from './footer-geniee'

interface FooterProps {
  /** 한 화면에 맞춰 그리는 페이지용. 높이를 줄여 작게 보여 준다 */
  compact?: boolean
}

/** 광고 없는 버전의 푸터. 광고 대신 유료 사용자 전용 문구를 보여 준다 */
const PaidUserFooter = ({ compact = false }: FooterProps) => (
  <footer
    className={cn(
      'bg-slate-200 px-4 py-3 text-center text-base font-bold text-slate-500 dark:bg-dark-base dark:text-dark-subtle',
      compact && 'py-1.5 text-sm font-semibold',
    )}
  >
    본 페이지는 유료 사용자 전용입니다. URL 공유 및 외부 유출을 금지합니다.
  </footer>
)

const Footer = ({ compact = false }: FooterProps) => {
  if (AD_FREE) return <PaidUserFooter compact={compact} />
  // 한 화면에 맞추는 페이지에는 하단 광고를 두지 않는다
  if (compact) return null

  return (
    <>
      <FooterGeniee includeDevice={['mobile', 'tablet']} />
      <footer
        className={cn(
          'max-h-[14.5rem] bg-slate-200 dark:bg-dark-base tab:max-h-[17.4375rem] tab:min-h-[11.875rem] pc:mb-0 pc:max-h-[9.5rem] pc:min-h-[9.5rem]',
        )}
      >
        <div
          className={cn(
            'flex h-full flex-col items-center pc-lg:container pc:mx-auto pc:w-full pc:flex-row pc:justify-center pc:space-x-0 pc:px-[2.25rem] pc:py-2 pc-lg:space-x-0 pc-lg:px-[4.5rem]',
          )}
        >
          <FooterGeniee includeDevice={['desktop', 'desktop-large']} />
        </div>
      </footer>
    </>
  )
}

export { Footer }

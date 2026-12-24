'use client'

import { FC, PropsWithChildren, useEffect } from 'react'
import { usePathname } from 'next/navigation'

import { AD_FREE, LONG_MODE_ENABLED } from '../config/feature'
import { ROUTES } from '../config/routes'
import { cn } from '../lib/tailwind-merge'
import { removeOverlayAd } from '../lib/geniee-ssp'
import { Header } from './header'
import { Footer } from './footer'
import { MainGeniee } from './main-geniee'

// 한 화면에 맞춰 그리고 하단 광고(푸터)를 두지 않는 페이지.
// 페이지 자체는 스크롤하지 않고 안쪽 영역이 스크롤한다
const FIT_SCREEN_PATHS: string[] = LONG_MODE_ENABLED
  ? [ROUTES.longResults.path]
  : []

const BaseLayout: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname()
  // trailingSlash: true라 경로 끝에 '/'가 붙어 온다 (/results/long/)
  const path = (pathname ?? '').replace(/\/+$/, '')
  const isFitScreen = FIT_SCREEN_PATHS.includes(path)

  // 다른 페이지에서 띄운 하단 오버레이 광고가 남아 있으면 걷어 낸다
  useEffect(() => {
    if (isFitScreen && !AD_FREE) removeOverlayAd()
  }, [isFitScreen])

  return (
    <div
      className={cn(
        'grid min-h-screen grid-rows-[auto_1fr_auto] bg-slate-200 dark:bg-dark-base pc:bg-background',
        isFitScreen && 'h-dvh grid-rows-[auto_minmax(0,1fr)_auto]',
      )}
    >
      <Header />
      <div
        className={cn(
          'flex bg-background pc-lg:container pc:mx-auto pc:w-full pc:px-[2.25rem] pc-lg:px-[4.5rem]',
          isFitScreen && 'min-h-0',
        )}
      >
        {/* 레이아웃 쉬프트 방지 */}
        <div className='flex h-full flex-1'>{children}</div>
        {/* 광고 영역 */}
        {!AD_FREE && <MainGeniee compact={isFitScreen} />}
      </div>
      <Footer compact={isFitScreen} />
    </div>
  )
}

export { BaseLayout }

'use client'

// 루트 레이아웃을 거치지 않으므로 스타일과 글꼴도 직접 불러온다
import '@/app/styles/globals.css'

import { pretendard } from '@/app/font'
import { AD_FREE } from '@/shared/config'
import { cn } from '@/shared/lib/tailwind-merge'
import { Footer } from '@/shared/ui/footer'
import { Header } from '@/shared/ui/header'
import { ThemeProvider } from '@/shared/ui/theme-provider'

// <a> 에는 basePath 가 자동으로 붙지 않으므로 직접 붙인다
const HOME_URL = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/`

/**
 * 처리하지 못한 오류가 났을 때 화면 전체를 대신하는 안내.
 *
 * @description
 * 루트 레이아웃을 통째로 대신하므로 그 안의 GenieeProvider 가 없다.
 * 광고를 그리면 이 화면마저 오류가 나므로 BaseLayout 을 쓰지 않고 광고 없이 그린다.
 */
export default function GlobalError() {
  return (
    <html lang='ko' className={pretendard.variable} suppressHydrationWarning>
      <body className={cn(pretendard.className, 'antialiased')}>
        <title>오류가 발생했습니다</title>
        <ThemeProvider>
          <div className='grid min-h-screen grid-rows-[auto_1fr_auto] bg-background'>
            <Header />
            <main className='mx-4 my-12 flex flex-col items-center justify-center rounded-lg bg-white p-5 dark:bg-dark-surface tab:mx-[3.75rem] tab:rounded-[1rem] pc-lg:mx-auto pc-lg:w-full pc-lg:max-w-[80rem]'>
              <h2 className='text-2xl font-semibold leading-[150%] tracking-tight dark:text-dark-text tab:text-[2rem] pc:text-[3rem]'>
                오류가 발생했습니다
              </h2>
              <p className='mt-3 text-center text-base font-normal leading-[140%] tracking-tight text-slate-600 dark:text-dark-text tab:text-xl pc:mt-6 pc:text-2xl'>
                이 문제를 해결하는 동안 잠시 기다렸다가
                <br className='hidden tab:block' /> 다시 시도해 주세요.
                지속적으로 오류가 발생할 경우에는
                <br className='hidden tab:block' /> urimal@pusan.ac.kr로 문의해
                주세요.
              </p>
              <div className='mt-7 flex gap-3 tab:mt-8 pc:mt-11 pc:gap-4'>
                <a
                  href='mailto:urimal@pusan.ac.kr'
                  className='flex h-[3.375rem] w-[8rem] items-center justify-center rounded-lg border-2 border-primary bg-white p-0 text-lg font-semibold text-primary pc:h-[4rem] pc:w-[9.5rem] pc:text-xl'
                >
                  문의하기
                </a>
                <a
                  href={HOME_URL}
                  className='flex h-[3.375rem] w-[8rem] items-center justify-center rounded-lg bg-primary p-0 text-lg font-semibold text-white pc:h-[4rem] pc:w-[9.5rem] pc:text-xl'
                >
                  처음 페이지
                </a>
              </div>
            </main>
            {/* 광고 없는 버전의 푸터는 문구만 있어 그대로 보여 준다 */}
            {AD_FREE && <Footer />}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

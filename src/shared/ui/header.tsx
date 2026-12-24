'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from './button'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { sendPreviousVersionClickedEvent } from '../lib/send-ga-event'
import { AD_FREE } from '../config/feature'
import { SITE_URL } from '../config/site'
import { ThemeToggle } from './theme-toggle'
import { InstallAppButton } from './install-app-button'
import { InstallExtensionButton } from './install-extension-button'

const Header = () => {
  const handlePreviousVersionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    e.preventDefault()
    sendPreviousVersionClickedEvent()
    // GA 이벤트 전송을 잠깐 기다린 후 이동
    setTimeout(() => {
      window.location.href = 'https://nara-speller.co.kr/old_speller/'
    }, 200)
  }

  return (
    <div className='flex items-center justify-center bg-white dark:bg-dark-surface'>
      <header className='flex flex-1 items-center justify-between p-[1rem_1.5rem] pc-lg:container tab:p-[1.25rem_3.75rem] pc:w-full pc:p-[1rem_1.875rem] pc-lg:p-[1.25rem_2rem]'>
        <div className='flex items-center gap-3 tab:gap-4 pc:gap-5'>
          <Link href='/speller'>
            <div className='text-xl font-bold tab:text-2xl'>
              <div className='relative h-[1.375rem] w-[6.75rem] tab:h-[1.6875rem] tab:w-[8.625rem] pc:h-[1.6875rem] pc:w-[7.5rem] min-[1280px]:w-[9rem]'>
                <Image
                  src='/logo.svg'
                  alt='바른한글 로고'
                  fill
                  className='object-contain dark:hidden'
                />
                <Image
                  src='/logo-dark.svg'
                  alt='바른한글 로고'
                  fill
                  className='hidden object-contain dark:block'
                />
              </div>
            </div>
          </Link>
          <div className='flex items-center gap-2'>
            <InstallAppButton />
            <InstallExtensionButton />
          </div>
        </div>
        {/* 1280px 보다 좁으면 메뉴가 두 줄로 꺾이지 않도록 간격과 여백을 줄인다 */}
        <div className='hidden items-center gap-1 whitespace-nowrap pc:flex min-[1280px]:gap-4'>
          <Link href='/speller' className={classes.linkButton}>
            처음으로
          </Link>
          <Link href='/about' className={classes.linkButton}>
            소개
          </Link>
          <Link href='/notice' className={classes.linkButton}>
            알리는 글
          </Link>
          <Link href='/guide' className={classes.linkButton}>
            사용법
          </Link>
          {!AD_FREE && (
            <Link href='/qa-board' className={classes.linkButton}>
              묻고 답하기
            </Link>
          )}
          <Link href='/feedback' className={classes.linkButton}>
            문의하기
          </Link>
          {/* 이 앱 바깥의 페이지라 basePath 가 붙지 않도록 전체 주소를 쓴다 */}
          <a
            href={`${SITE_URL}/urimal/urimal_new/`}
            className={classes.linkButton}
            target='_blank'
          >
            우리말배움터↗️
          </a>
          <a
            href='#'
            className='mx-1 hidden rounded-lg border border-[#B8B8BE] p-3 font-semibold !leading-none text-slate-500 hover:bg-accent dark:border-dark-border dark:text-dark-text dark:hover:bg-dark-elevated tab:inline-flex tab:text-xl pc:text-base min-[1280px]:mx-0'
            onClick={handlePreviousVersionClick}
          >
            이전 버전 사용하기
          </a>
          <ThemeToggle />
        </div>
        <div className='flex items-center gap-1 pc:hidden'>
          <ThemeToggle />
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <Button className='size-6 bg-icon-menu bg-[length:1.25rem] bg-center bg-no-repeat p-0 hover:bg-accent dark:brightness-0 dark:invert tab:size-7 tab:bg-[length:1.75rem] pc:hidden'>
              <span className='sr-only'>메뉴보기</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align='end'
            className='w-auto rounded-lg bg-slate-100 p-0 dark:bg-dark-elevated'
          >
            <ul>
              <li className='group'>
                <Link href='/about' className={classes.popoverButton}>
                  <i
                    className={`${classes.popoverIcon} bg-icon-question group-hover:bg-icon-question-white`}
                  />
                  소개
                </Link>
              </li>
              <li className='group'>
                <Link href='/notice' className={classes.popoverButton}>
                  <i
                    className={`${classes.popoverIcon} bg-icon-info group-hover:bg-icon-info-white`}
                  />
                  알리는 글
                </Link>
              </li>
              <li className='group'>
                <Link
                  href='/guide'
                  className='flex items-center gap-2 border-b border-slate-200 px-2 py-2.5 pr-3 text-sm leading-none group-hover:text-primary dark:border-dark-border dark:text-dark-text tab:text-base'
                >
                  <i
                    className={`${classes.popoverIcon} bg-icon-info group-hover:bg-icon-info-white`}
                  />
                  사용법
                </Link>
              </li>
              {!AD_FREE && (
                <li className='group'>
                  <Link href='/qa-board' className={classes.popoverButton}>
                    <i
                      className={`${classes.popoverIcon} bg-icon-question group-hover:bg-icon-question-white`}
                    />
                    묻고 답하기
                  </Link>
                </li>
              )}
              <li className='group'>
                <Link href='/feedback' className={classes.popoverButton}>
                  <i
                    className={`${classes.popoverIcon} bg-icon-question group-hover:bg-icon-question-white`}
                  />
                  문의하기
                </Link>
              </li>
              <li className='group'>
                <a
                  href='#'
                  className={`${classes.popoverButton} border-none`}
                  onClick={handlePreviousVersionClick}
                >
                  <i
                    className={`${classes.popoverIcon} bg-icon-history-back group-hover:bg-icon-history-back-white`}
                  />
                  이전 버전 사용하기
                </a>
              </li>
            </ul>
          </PopoverContent>
        </Popover>
      </header>
    </div>
  )
}

const classes = {
  linkButton:
    'rounded-md px-2 py-2.5 font-semibold !leading-none hover:bg-accent dark:text-dark-text dark:hover:bg-dark-elevated tab:inline-flex pc:text-xl min-[1280px]:px-3',
  popoverButton:
    'flex items-center gap-2 border-b border-slate-200 px-2 py-2.5 pr-3 text-sm leading-none group-hover:text-primary dark:border-dark-border dark:text-dark-text tab:text-base',
  popoverIcon:
    'box-content inline-flex size-4 rounded-full bg-[length:1rem] bg-center bg-no-repeat p-1 group-hover:bg-primary group-hover:text-white tab:size-5 tab:bg-[length:1.25rem]',
}

export { Header }

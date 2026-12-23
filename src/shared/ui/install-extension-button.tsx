'use client'

import { useEffect, useState } from 'react'
import { Puzzle } from 'lucide-react'

import { EXTENSION_STORE_URL } from '@/shared/config/site'
import { canInstallExtension } from '@/shared/lib/get-install-environment'
import { sendExtensionInstallClickedEvent } from '@/shared/lib/send-ga-event'
import { Button } from './button'
import {
  INSTALL_BUTTON_CLASS,
  INSTALL_BUTTON_LABEL_CLASS,
} from './install-button-class'

/**
 * 헤더의 확장 프로그램 설치 버튼. 크롬 웹 스토어의 설치 페이지를 새 탭으로 연다.
 *
 * @description
 * 확장 프로그램을 설치할 수 있는 PC 의 크롬 계열 브라우저에서만 보여 준다.
 * 환경은 브라우저에서만 알 수 있으므로 마운트 전에는 그리지 않는다.
 */
const InstallExtensionButton = () => {
  const [installable, setInstallable] = useState(false)

  useEffect(() => {
    setInstallable(canInstallExtension())
  }, [])

  if (!installable) return null

  return (
    <Button asChild variant='ghost' className={INSTALL_BUTTON_CLASS}>
      <a
        href={EXTENSION_STORE_URL}
        target='_blank'
        rel='noopener noreferrer'
        onClick={sendExtensionInstallClickedEvent}
        aria-label='확장 설치'
        title='바른한글 확장 프로그램 설치'
      >
        <Puzzle />
        <span className={INSTALL_BUTTON_LABEL_CLASS}>확장 설치</span>
      </a>
    </Button>
  )
}

export { InstallExtensionButton }

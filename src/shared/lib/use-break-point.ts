import { useSyncExternalStore } from 'react'

import { getBreakpoint } from '../lib/get-break-point'

export type Breakpoint = ReturnType<typeof getBreakpoint>

const subscribe = (onChange: () => void) => {
  window.addEventListener('resize', onChange)
  return () => window.removeEventListener('resize', onChange)
}

const getServerBreakpoint = (): Breakpoint => 'ssr'

/**
 * 현재 화면 폭의 구간.
 *
 * @description
 * 서버는 화면 폭을 모르므로 'ssr' 로 그린다. 브라우저도 서버가 그린 화면을 이어받는
 * 첫 렌더에서는 'ssr' 을 쓰고 곧바로 실제 값으로 바꿔, 하이드레이션 불일치가 나지 않는다.
 */
export const useBreakpoint = (): Breakpoint =>
  useSyncExternalStore(subscribe, getBreakpoint, getServerBreakpoint)

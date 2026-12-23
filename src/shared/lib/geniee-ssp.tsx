'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * 전면광고(인터스티셜) 슬롯 ID
 * ID 기반으로 동작하지만, 기존 배너와 달리 registerPassback / rerun 대상이 아니며
 * 첫 접속 시 applyPassback만 1회 호출합니다.
 */
export const INTERSTITIAL_ID = '1661649_nara-speller.co.kr_interstitial'

/** 긴글 모드 페이지에 들어올 때 띄우는 PC 전면광고 슬롯 ID. 같은 래퍼(223680/3011)를 쓴다 */
export const LONG_MODE_INTERSTITIAL_ID =
  '1681177_nara-speller.co.kr_interstitial_pc'

// Geniee SSP 광고 ID 상수 (guide에서 제공된 ads.ts 패턴 따름)
export const ads = {
  overlay: '1597526_nara-speller.co.kr_overlay',
  banner160x600: '1597525_nara-speller.co.kr_standardbanner_160x600',
  banner729x90: '1598714_nara-speller.co.kr_standardbanner_729x90',
} as const

// 기존 GENIEE_IDS 호환성 유지
export const GENIEE_IDS = {
  OVERLAY_ID: ads.overlay,
  BANNER_ID_160x600: ads.banner160x600,
  BANNER_ID_729x90: ads.banner729x90,
} as const

declare global {
  interface Window {
    gnshbrequest: {
      cmd: Array<() => void>
      registerPassback: (id: string) => void
      rerun: () => void
      applyPassback: (id: string, selector: string) => void
      forceInternalRequest: () => void
      preventFirstRun: () => void
      removeOverlay: () => void
    }
  }
}

// ✅ 전역 상태: 현재 활성화된 광고 슬롯 ID 추적
let currentActiveSlots = new Set<string>()
let initPromise: Promise<void> | null = null
// 슬롯별로 광고를 마지막으로 요청한 시각 (처음 표시 · 재로드 모두 포함)
const lastRequestedAt = new Map<string, number>()

/**
 * ✅ registerPassback + rerun을 실행하는 Promise 반환
 * @param slots - 초기화할 광고 슬롯 ID 배열
 */
const initializeGenieeSlots = (slots: string[]): Promise<void> => {
  return new Promise<void>((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Window is not available'))
      return
    }

    let initialized = false

    const performInit = () => {
      if (initialized) return // 이미 초기화된 경우 중복 실행 방지

      try {
        console.log(`[Geniee] Initializing slots: ${slots.join(', ')}`)

        // ① registerPassback 실행
        slots.forEach(id => {
          window.gnshbrequest.registerPassback(id)
        })

        // ② rerun 실행
        window.gnshbrequest.rerun()

        console.log('[Geniee] Initialization completed.')
        initialized = true
        resolve()
      } catch (error) {
        console.error('[Geniee] Initialization failed:', error)
        reject(error)
      }
    }

    window.gnshbrequest = window.gnshbrequest || { cmd: [] }

    if (typeof window.gnshbrequest.registerPassback === 'function') {
      performInit()
    } else {
      window.gnshbrequest.cmd.push(performInit)

      // 백업: 5초 타임아웃 (wrapper가 로드되지 않았을 경우에만)
      setTimeout(() => {
        if (initialized) return // 이미 초기화됨

        if (typeof window.gnshbrequest.registerPassback === 'function') {
          console.log('[Geniee] Retrying initialization...')
          performInit()
        } else {
          reject(new Error('Geniee wrapper not loaded'))
        }
      }, 5000)
    }
  })
}

/**
 * ✅ HB Wrapper 최초 초기화 훅 (앱에서 한 번만 실행)
 */
export const useGenieeAdClient = () => {
  const [isInitialized, setIsInitialized] = useState(false)
  const initStartedRef = useRef(false)

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    if (initStartedRef.current) return

    initStartedRef.current = true

    // 최초 로드 시 모든 광고 슬롯 초기화
    const allSlots = Object.values(ads)
    currentActiveSlots = new Set(allSlots)

    initPromise = initializeGenieeSlots(allSlots)
    initPromise
      .then(() => {
        console.log(
          '[Geniee] Initialization successful, setting isInitialized to true',
        )
        setIsInitialized(true)
      })
      .catch(error => {
        console.error('[Geniee] Failed to initialize:', error)
        setIsInitialized(false)
      })
  }, [])

  useEffect(() => {
    return () => {
      if (typeof window === 'undefined') return
      window.gnshbrequest = window.gnshbrequest || { cmd: [] }
      window.gnshbrequest.cmd.push(() => {
        window.gnshbrequest.removeOverlay()
      })
    }
  }, [])

  return { isInitialized }
}

/**
 * ✅ 개별 광고 슬롯 렌더링 훅
 * - 슬롯이 처음 마운트되거나 이전과 다른 슬롯일 경우 재초기화
 * - isInitialized가 true가 될 때까지 대기
 */
export const useRenderGenieeAd = (slotId: string, isInitialized: boolean) => {
  const processedRef = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!isInitialized) {
      console.log(
        `[Geniee] Waiting for initialization before rendering ${slotId}`,
      )
      return
    }
    if (processedRef.current) return

    const passbackQuery = `[data-cptid='${slotId}']`

    const renderAd = async () => {
      try {
        // ③-1 현재 활성 슬롯에 없는 경우 재초기화 필요
        if (!currentActiveSlots.has(slotId)) {
          console.log(
            `[Geniee] New slot detected: ${slotId}. Re-initializing...`,
          )

          // 모든 슬롯 재등록 (Geniee 요구사항)
          const allSlots = Object.values(ads)
          currentActiveSlots = new Set(allSlots)

          // 기존 Promise 무효화 후 재초기화
          initPromise = initializeGenieeSlots(allSlots)
          await initPromise
        } else {
          // 이미 초기화된 경우 Promise 대기
          if (initPromise) {
            await initPromise
          }
        }

        // ③-2 applyPassback 실행
        window.gnshbrequest = window.gnshbrequest || { cmd: [] }
        window.gnshbrequest.cmd.push(() => {
          console.log(`[Geniee] Executing applyPassback for ${slotId}.`)
          window.gnshbrequest.applyPassback(slotId, passbackQuery)
          lastRequestedAt.set(slotId, Date.now())
          processedRef.current = true
        })
      } catch (error) {
        console.error(`[Geniee] Failed to apply passback for ${slotId}:`, error)
      }
    }

    renderAd()
  }, [slotId, isInitialized])
}

/**
 * 특정 광고 슬롯을 재로드하는 함수 (Geniee 공식)
 * 페이지 이동 등으로 광고를 새로고침할 때 사용
 */
export const reloadAd = (slotId: string) => {
  if (typeof window === 'undefined' || !window.gnshbrequest) {
    console.warn('[Geniee] gnshbrequest is not available')
    return
  }

  window.gnshbrequest.cmd.push(() => {
    console.log(
      `[Geniee] Reloading ad for ${slotId}: registerPassback -> rerun -> removeOverlay -> applyPassback`,
    )

    window.gnshbrequest.registerPassback(slotId)
    window.gnshbrequest.rerun()
    window.gnshbrequest.removeOverlay()

    const passbackQuery = `[data-cptid='${slotId}']`
    window.gnshbrequest.applyPassback(slotId, passbackQuery)
    lastRequestedAt.set(slotId, Date.now())
  })
}

/**
 * 마지막 요청(처음 표시 포함)에서 minIntervalMs 이상 지났을 때만 재로드한다.
 * 아직 지나지 않았으면 예약하지 않고 건너뛴다
 */
export const reloadAdAfterInterval = (
  slotId: string,
  minIntervalMs: number,
) => {
  const elapsed = Date.now() - (lastRequestedAt.get(slotId) ?? 0)
  if (elapsed < minIntervalMs) return

  reloadAd(slotId)
}

/**
 * 화면 하단에 떠 있는 오버레이 광고를 걷어 낸다.
 * 하단 광고를 두지 않는 페이지로 이동했을 때 사용
 */
export const removeOverlayAd = () => {
  if (typeof window === 'undefined') return
  window.gnshbrequest = window.gnshbrequest || { cmd: [] }
  window.gnshbrequest.cmd.push(() => {
    window.gnshbrequest.removeOverlay()
  })
}

/**
 * ✅ 전면광고(인터스티셜) 렌더링 훅
 *
 * Geniee 제공 스니펫과 동일한 동작을 React 라이프사이클에 맞춰 옮긴 것:
 * ① wrapper.min.js 는 app/index.tsx <head> 에서 이미 로드되므로 중복 로드 분기는 생략
 * ② data-cptid 컨테이너를 document.body 최상단에 직접 생성 (전면광고이므로 레이아웃 영향 없는 위치)
 * ③ gnshbrequest.cmd 큐에 applyPassback push
 *
 * 첫 접속 시 1회만 송출하는 포맷이므로 라우팅 변경에 따른 재호출은 하지 않습니다.
 * (사용자별 24시간 1회 제한은 광고 플랫폼에서 처리)
 *
 * @param slotId 기본은 첫 접속용 슬롯. 긴글 모드는 LONG_MODE_INTERSTITIAL_ID
 * @param enabled false면 송출하지 않음 (훅 인스턴스당 1회)
 */
export const useRenderGenieeInterstitial = (
  isInitialized: boolean,
  slotId: string = INTERSTITIAL_ID,
  enabled = true,
) => {
  const processedRef = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!isInitialized || !enabled) return
    if (processedRef.current) return // 세션 내 1회만 호출

    processedRef.current = true

    // ② 전면광고 컨테이너 생성
    const container = document.createElement('div')
    container.setAttribute('data-cptid', slotId)
    document.body.appendChild(container)

    // ③ applyPassback 예약
    window.gnshbrequest = window.gnshbrequest || { cmd: [] }
    window.gnshbrequest.cmd.push(() => {
      console.log(`[Geniee] Executing applyPassback for ${slotId}.`)
      window.gnshbrequest.applyPassback(slotId, `[data-cptid='${slotId}']`)
    })

    return () => {
      container.remove()
    }
  }, [isInitialized, slotId, enabled])
}

/**
 * 광고 슬롯 컴포넌트
 * data-cptid 속성을 가진 div 요소를 렌더링
 */
interface GenieeAdSlotProps {
  adId: string
  isInitialized: boolean
  className?: string
  style?: React.CSSProperties
}

export const GenieeAdSlot = ({
  adId,
  isInitialized,
  className,
  style,
}: GenieeAdSlotProps) => {
  useRenderGenieeAd(adId, isInitialized)

  return (
    <div
      data-cptid={adId}
      className={className}
      style={{ display: 'block', ...style }}
    />
  )
}

// 기존 GenieeSSP 컴포넌트는 호환성을 위해 유지하지만 사용하지 않음
export const GenieeSSP = () => {
  console.warn(
    'GenieeSSP is deprecated. Use useGenieeAdClient and GenieeAdSlot instead.',
  )
  return null
}

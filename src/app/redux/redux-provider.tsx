'use client'

import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'

import { initialState, persistor, store } from './store'

/**
 * Redux 스토어만 제공한다.
 *
 * @description
 * 세션 복원을 기다리지 않으므로 하위 페이지가 정상적으로 서버 렌더링된다.
 * 복원된 값이 필요한 컴포넌트는 `usePersistRehydrated` 로 복원 완료 시점을 잡는다.
 * 복원이 하이드레이션보다 먼저 끝날 수 있어, 서버 HTML 을 이어받는 첫 렌더에서는
 * `serverState` 로 복원 전 상태를 쓰게 한다. (직후에 복원된 값으로 다시 그린다)
 */
const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store} serverState={initialState}>
      {children}
    </Provider>
  )
}

/**
 * 세션 복원이 끝날 때까지 children 렌더링을 보류한다.
 *
 * @description
 * 첫 렌더부터 복원된 상태가 있어야 동작하는 페이지(예: 검사 결과가 없으면
 * 다른 경로로 보내는 화면)에만 사용한다.
 * 복원은 브라우저에서만 일어나므로 이 컴포넌트 하위는 서버 HTML 이 비어 있다.
 * 따라서 검색 색인이 필요한 페이지에는 쓰지 않는다.
 */
const PersistGateProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <PersistGate loading={null} persistor={persistor}>
      {children}
    </PersistGate>
  )
}

// 긴글 모드 상태는 바뀐 항목을 1초에 하나씩 모아 저장하므로 검사 직후에는 몇 초가 걸린다.
// 그 사이 새로고침해도 결과를 잃지 않도록, 화면을 떠나거나 가릴 때 남은 항목을 바로 저장한다
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => persistor.flush())
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persistor.flush()
  })
}

export { ReduxProvider, PersistGateProvider }

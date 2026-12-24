import { configureStore } from '@reduxjs/toolkit'
import {
  persistStore,
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist'

import { rootReducer } from './reducers'
import { persistConfig } from './persist-config'

declare global {
  type AppDispatch = typeof store.dispatch
  type RootState = ReturnType<typeof rootReducer>
}

const persistedReducer = persistReducer<RootState>(persistConfig, rootReducer)

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

// 세션 복원을 시작하기 전의 상태. 서버가 그린 화면과 같다
const initialState = store.getState()

const persistor = persistStore(store)

export { store, persistor, initialState }

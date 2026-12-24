import { AxiosRequestConfig, AxiosResponse } from 'axios'
import {
  CheckPayload,
  CheckResponse,
  ClickReplacePayload,
  NotChangePayload,
  UserReplacePayload,
} from './speller-schema'

export interface VersionResponse {
  curVersion: string
}

export interface SpellerService {
  check: (
    payload: CheckPayload,
    config?: AxiosRequestConfig<CheckPayload>,
  ) => Promise<AxiosResponse<CheckResponse>>
  logUserReplace: (payload: UserReplacePayload) => void
  logClickReplace: (payload: ClickReplacePayload) => void
  notChange: (payload: NotChangePayload) => void
  version: () => void
}

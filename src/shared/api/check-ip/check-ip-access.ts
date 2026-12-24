'use server'

import { ENDPOINT } from '../../config'
import { baseURL } from '../client'
import { CheckIpRequest, CheckIpResponseSchema, IpSchema } from './schema'

const REVALIDATE_SEC = 300 // 5분(300초)
// 페이지를 그리기 전에 기다리는 요청이라, IP 확인 서버가 멈춰도 화면이 오래 막히지 않게 짧게 둔다
const TIMEOUT_MS = 3_000
const errorMsg = {
  unknown: 'Unable to use the IP filtering service.',
  invalid: 'Invalid IP address.',
  parse: 'Failed to receive a valid IP response from the server.',
}

const checkIpAllowed = async (clientIp: string): Promise<boolean> => {
  const parsed = IpSchema.safeParse(clientIp)

  if (!parsed.success) {
    throw new Error(errorMsg.invalid)
  }

  const payload: CheckIpRequest = { clientIp }
  const response = await fetch(`${baseURL}${ENDPOINT.FILTER_IP}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    cache: 'force-cache',
    next: { revalidate: REVALIDATE_SEC },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error(errorMsg.unknown)
  }

  const json = await response.json()
  const parsedResponse = CheckIpResponseSchema.safeParse(json)

  if (!parsedResponse.success) {
    throw new Error(errorMsg.parse)
  }

  return parsedResponse.data.allowed
}

export { checkIpAllowed }

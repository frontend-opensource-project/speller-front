'use server'

import {
  SpellerApi,
  notChangePayloadSchema,
  type NotChangePayload,
} from '@/entities/speller'
import axios from 'axios'

export const logCopyAction = async (payload: NotChangePayload) => {
  try {
    const validatedPayload = notChangePayloadSchema.parse(payload)
    await SpellerApi.notChange(validatedPayload)
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.message)
    } else {
      throw new Error(String(error))
    }
  }
}

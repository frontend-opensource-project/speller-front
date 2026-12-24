'use server'

import axios from 'axios'
import {
  bugReportPayloadSchema,
  type BugReportPayload,
} from '../model/report-schema'
import { ReportApi } from './report-service'

export const sendReportAction = async (payload: BugReportPayload) => {
  try {
    const validatedPayload = bugReportPayloadSchema.parse(payload)
    await ReportApi.sendReport(validatedPayload)
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.message)
    } else {
      throw new Error(String(error))
    }
  }
}

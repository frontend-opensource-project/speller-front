import type { BugReportPayload } from './report-schema'

export interface ReportService {
  sendReport: (payload: BugReportPayload) => void
}

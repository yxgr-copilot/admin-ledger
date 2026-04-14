// src/utils/date.ts
// 日期格式化工具
import dayjs from 'dayjs'

/**
 * 格式化日期为 YYYY-MM-DD
 */
export function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return '-'
  const d = dayjs(dateStr)
  return d.isValid() ? d.format('YYYY-MM-DD') : '-'
}

/**
 * 格式化时间为 YYYY-MM-DD HH:mm:ss
 */
export function formatDateTime(dateStr: string | null | undefined): string {
  if (!dateStr) return '-'
  const d = dayjs(dateStr)
  return d.isValid() ? d.format('YYYY-MM-DD HH:mm:ss') : '-'
}

/**
 * 格式化为简短时间 YYYY-MM-DD HH:mm
 */
export function formatShortDateTime(dateStr: string | null | undefined): string {
  if (!dateStr) return '-'
  const d = dayjs(dateStr)
  return d.isValid() ? d.format('YYYY-MM-DD HH:mm') : '-'
}

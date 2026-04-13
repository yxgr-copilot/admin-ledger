// src/store/auth.ts
// 认证状态管理（Zustand）
// 管理管理员的登录状态、Token、用户信息
import { create } from 'zustand'

// 管理员信息
interface AdminInfo {
  id: number
  username: string
  roles: string[]       // 拥有的角色标识
  permissions: string[] // 拥有的权限标识列表
}

// 认证状态
interface AuthState {
  token: string | null
  adminInfo: AdminInfo | null
  login: (token: string, info: AdminInfo) => void
  logout: () => void
  hasPermission: (code: string) => boolean
}

// 从 localStorage 恢复初始状态
const savedToken = localStorage.getItem('admin_token')

// 安全地解析存储的管理员信息，避免 "undefined" 等非法JSON导致报错
let savedAdminInfo: AdminInfo | null = null
try {
  const raw = localStorage.getItem('admin_info')
  if (raw && raw !== 'undefined' && raw !== 'null') {
    savedAdminInfo = JSON.parse(raw)
  }
} catch {
  localStorage.removeItem('admin_info')
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: savedToken || null,
  adminInfo: savedAdminInfo,

  // 登录：保存 Token 和管理员信息
  login: (token, info) => {
    localStorage.setItem('admin_token', token)
    localStorage.setItem('admin_info', JSON.stringify(info))
    set({ token, adminInfo: info })
  },

  // 登出：清除所有状态
  logout: () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_info')
    set({ token: null, adminInfo: null })
  },

  // 权限检查：当前用户是否拥有指定权限
  hasPermission: (code) => {
    const info = get().adminInfo
    if (!info) return false
    // 超级管理员拥有所有权限
    if (info.roles.includes('super_admin')) return true
    return info.permissions.includes(code)
  },
}))

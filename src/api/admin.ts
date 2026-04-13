// src/api/admin.ts
// 管理后台 API 接口定义
// 使用 Axios 封装所有后端接口
import request from '@/utils/request'

// ========== 类型定义 ==========

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  admin: {
    id: number
    username: string
    roles: string[]
    permissions: string[]
  }
}

export interface DashboardData {
  total_users: number
  today_new_users: number
  total_records: number
  today_new_records: number
  total_income: number
  total_expense: number
  total_balance: number
  total_devices: number
  logged_in_devices: number
  anonymous_devices: number
}

export interface PageParams {
  page: number
  size: number
  keyword?: string
}

export interface UserItem {
  id: number
  username: string | null
  email: string | null
  phone: string | null
  vip_level: number
  device_platform: string | null
  status: number
  created_at: string
}

export interface RecordItem {
  id: number
  user_id: number
  username: string | null
  title: string
  amount: number
  type: 'income' | 'expense'
  category_name: string
  record_date: string
  created_at: string
}

export interface CategoryItem {
  id: number
  name: string
  icon: string
  type: 'income' | 'expense'
  sort_order: number
  is_default: boolean
  status: number
}

export interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  is_preset: boolean
  permissions: string[]
  status: number
}

export interface PermissionItem {
  id: number
  name: string
  code: string
  module: string
  description: string
}

// ========== 接口函数 ==========

// 管理员登录
export const adminLogin = (data: LoginParams) =>
  request.post<any, LoginResult>('/admin/login', data)

// 管理员登出
export const adminLogout = () =>
  request.post('/admin/logout')

// 获取当前管理员信息
export const getAdminProfile = () =>
  request.get<any, LoginResult>('/admin/profile')

// 数据大盘
export const getDashboard = () =>
  request.get<any, DashboardData>('/admin/dashboard')

// 趋势数据
export const getDashboardTrend = (params: { year?: number; month?: number }) =>
  request.get('/admin/dashboard/trend', { params })

// 分类占比
export const getDashboardCategory = (params: { year?: number; month?: number }) =>
  request.get('/admin/dashboard/category', { params })

// 设备分布
export const getDashboardDevice = () =>
  request.get('/admin/dashboard/device')

// 设备型号下钻
export const getDeviceModels = (params: { platform: string }) =>
  request.get('/admin/dashboard/device/models', { params })

// 用户列表
export const getUserList = (params: PageParams) =>
  request.get<any, { list: UserItem[]; total: number }>('/admin/user/list', { params })

// 用户详情
export const getUserDetail = (id: number) =>
  request.get(`/admin/user/${id}`)

// 禁用/启用用户
export const updateUserStatus = (id: number, status: number) =>
  request.put(`/admin/user/${id}/status`, { status })

// 删除用户
export const deleteUser = (id: number) =>
  request.delete(`/admin/user/${id}`)

// 全局记录列表
export const getRecordList = (params: PageParams & { type?: string; category_id?: number; start_date?: string; end_date?: string }) =>
  request.get<any, { list: RecordItem[]; total: number }>('/admin/record/list', { params })

// 删除记录
export const deleteRecord = (id: number) =>
  request.delete(`/admin/record/${id}`)

// 分类列表
export const getCategoryList = (params?: { type?: string }) =>
  request.get<any, CategoryItem[]>('/admin/category/list', { params })

// 新增分类
export const createCategory = (data: Partial<CategoryItem>) =>
  request.post('/admin/category', data)

// 编辑分类
export const updateCategory = (id: number, data: Partial<CategoryItem>) =>
  request.put(`/admin/category/${id}`, data)

// 删除分类
export const deleteCategory = (id: number) =>
  request.delete(`/admin/category/${id}`)

// 角色列表
export const getRoleList = () =>
  request.get<any, RoleItem[]>('/admin/role/list')

// 创建角色
export const createRole = (data: { name: string; code: string; description: string; permissions: string[] }) =>
  request.post('/admin/role', data)

// 编辑角色
export const updateRole = (id: number, data: Partial<RoleItem>) =>
  request.put(`/admin/role/${id}`, data)

// 删除角色
export const deleteRole = (id: number) =>
  request.delete(`/admin/role/${id}`)

// 权限列表
export const getPermissionList = () =>
  request.get<any, PermissionItem[]>('/admin/permission/list')

// 管理员列表
export const getAdminList = (params: PageParams) =>
  request.get('/admin/admin/list', { params })

// 创建管理员
export const createAdmin = (data: { username: string; password: string; roles: number[] }) =>
  request.post('/admin/admin', data)

// 编辑管理员
export const updateAdmin = (id: number, data: { roles: number[] }) =>
  request.put(`/admin/admin/${id}`, data)

// 删除管理员
export const deleteAdmin = (id: number) =>
  request.delete(`/admin/admin/${id}`)

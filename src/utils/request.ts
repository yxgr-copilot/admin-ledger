// src/utils/request.ts
// HTTP 请求封装（基于 Axios）
// 统一处理请求头、Token、错误响应
import axios from 'axios'
import { useAuthStore } from '@/store/auth'

// 创建 Axios 实例
const request = axios.create({
  baseURL: '/api/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器：自动添加 Token
request.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// 响应拦截器：统一处理错误
request.interceptors.response.use(
  (response) => {
    const res = response.data
    // 业务状态码非200，抛出错误
    if (res.code !== 200) {
      return Promise.reject(new Error(res.message || '请求失败'))
    }
    // 返回内层 data（业务数据）
    return res.data
  },
  (error) => {
    // 401 未认证，自动登出
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default request

// src/router/index.tsx
// 路由配置 + 权限守卫
// 未登录时跳转到登录页，已登录时渲染管理布局
import { Navigate, type RouteObject } from 'react-router-dom'
import { useAuthStore } from '@/store/auth'

// 懒加载页面（按需加载，优化首屏速度）
import { lazy, Suspense } from 'react'
import type { ReactNode } from 'react'

const Login = lazy(() => import('@/pages/Login'))
const Layout = lazy(() => import('@/layouts'))
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const User = lazy(() => import('@/pages/User'))
const Record = lazy(() => import('@/pages/Record'))
const Category = lazy(() => import('@/pages/Category'))
const Admin = lazy(() => import('@/pages/Admin'))
const Role = lazy(() => import('@/pages/Role'))
const Device = lazy(() => import('@/pages/Device'))

// 包裹懒加载组件，显示加载状态
const lazyLoad = (Component: React.LazyExoticComponent<() => ReactNode>) => (
  <Suspense fallback={<div style={{ padding: 50, textAlign: 'center' }}>加载中...</div>}>
    <Component />
  </Suspense>
)

// 权限守卫组件
// 检查是否已登录，未登录则跳转登录页
function AuthGuard({ children }: { children: ReactNode }) {
  const token = useAuthStore((s) => s.token)
  if (!token) return <Navigate to="/login" replace />
  return <>{children}</>
}

// 路由配置
export const routes: RouteObject[] = [
  {
    path: '/login',
    element: lazyLoad(Login),
  },
  {
    path: '/',
    element: (
      <AuthGuard>
        {lazyLoad(Layout)}
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: lazyLoad(Dashboard) },
      { path: 'user', element: lazyLoad(User) },
      { path: 'record', element: lazyLoad(Record) },
      { path: 'category', element: lazyLoad(Category) },
      { path: 'admin', element: lazyLoad(Admin) },
      { path: 'role', element: lazyLoad(Role) },
      { path: 'device', element: lazyLoad(Device) },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
]

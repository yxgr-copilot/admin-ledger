// src/main.tsx
// 应用入口文件
// 初始化 React、路由、Ant Design、React Query
import React from 'react'
import '@ant-design/v5-patch-for-react-19'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider, App as AntApp } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import 'dayjs/locale/zh-cn'
import App from './App'
import './styles/reset.css'

// React Query 客户端配置
// 用于管理服务端状态（缓存、重试、自动刷新等）
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,              // 失败重试1次
      staleTime: 5 * 60 * 1000, // 数据5分钟内视为新鲜
      refetchOnWindowFocus: false, // 窗口获焦不自动刷新
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: '#1677ff', // Ant Design 主色
            borderRadius: 6,
          },
        }}
      >
        <AntApp>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)

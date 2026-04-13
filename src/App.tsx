// src/App.tsx
// 应用根组件
// 处理路由渲染和全局布局
import { useRoutes } from 'react-router-dom'
import { routes } from './router'

function App() {
  const element = useRoutes(routes)
  return element
}

export default App

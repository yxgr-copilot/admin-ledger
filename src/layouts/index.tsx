// src/layouts/index.tsx
// 管理后台主布局
// 使用 Ant Design Pro 的 ProLayout 组件
// 包含：侧边栏菜单 + 顶栏 + 内容区域
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { ProLayout } from '@ant-design/pro-components'
import { LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { Dropdown, message } from 'antd'
import { useAuthStore } from '@/store/auth'

// 侧边栏菜单配置
const menuData = [
  {
    path: '/dashboard',
    name: '数据大盘',
    icon: <span>📊</span>,
  },
  {
    path: '/user',
    name: '用户管理',
    icon: <span>👥</span>,
  },
  {
    path: '/record',
    name: '记录管理',
    icon: <span>📝</span>,
  },
  {
    path: '/category',
    name: '分类管理',
    icon: <span>🏷️</span>,
  },
  {
    path: '/admin',
    name: '管理员管理',
    icon: <span>🔑</span>,
  },
  {
    path: '/role',
    name: '角色管理',
    icon: <span>🛡️</span>,
  },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { adminInfo, logout } = useAuthStore()

  // 退出登录
  const handleLogout = () => {
    logout()
    message.success('已退出登录')
    navigate('/login', { replace: true })
  }

  // 顶栏右侧用户菜单
  const rightActionsRender = () => (
    <Dropdown
      menu={{
        items: [
          {
            key: 'username',
            label: adminInfo?.username || '管理员',
            icon: <UserOutlined />,
            disabled: true,
          },
          { type: 'divider' as const },
          {
            key: 'logout',
            label: '退出登录',
            icon: <LogoutOutlined />,
            onClick: handleLogout,
          },
        ],
      }}
    >
      <span style={{ cursor: 'pointer', padding: '0 12px' }}>
        <UserOutlined /> {adminInfo?.username}
      </span>
    </Dropdown>
  )

  return (
    <ProLayout
      title="Ledger Admin"
      logo={<span style={{ fontSize: 24 }}>📒</span>}
      layout="mix"
      fixSiderbar
      contentWidth="Fluid"
      route={{ path: '/', routes: menuData }}
      location={{ pathname: location.pathname }}
      menuItemRender={(item, dom) => (
        <a onClick={() => item.path && navigate(item.path)}>{dom}</a>
      )}
      rightContentRender={rightActionsRender}
      headerTheme="light"
      style={{ minHeight: '100vh' }}
    >
      <Outlet />
    </ProLayout>
  )
}

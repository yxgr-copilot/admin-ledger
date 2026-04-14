// src/layouts/index.tsx
// 管理后台主布局 - 现代化设计
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { ProLayout } from '@ant-design/pro-components'
import { LogoutOutlined, UserOutlined, DashboardOutlined, TeamOutlined, FileTextOutlined, TagOutlined, SafetyCertificateOutlined, CrownOutlined, MobileOutlined } from '@ant-design/icons'
import { Dropdown, message, Avatar } from 'antd'
import { useAuthStore } from '@/store/auth'
import type { ReactNode } from 'react'

// 侧边栏菜单配置
const menuData = [
  {
    path: '/dashboard',
    name: '数据大盘',
    icon: <DashboardOutlined />,
  },
  {
    path: '/user',
    name: '用户管理',
    icon: <TeamOutlined />,
  },
  {
    path: '/record',
    name: '记录管理',
    icon: <FileTextOutlined />,
  },
  {
    path: '/category',
    name: '分类管理',
    icon: <TagOutlined />,
  },
  {
    path: '/admin',
    name: '管理员',
    icon: <SafetyCertificateOutlined />,
  },
  {
    path: '/role',
    name: '角色管理',
    icon: <CrownOutlined />,
  },
  {
    path: '/device',
    name: '设备管理',
    icon: <MobileOutlined />,
  },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { adminInfo, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    message.success('已退出登录')
    navigate('/login', { replace: true })
  }

  // 顶栏右侧
  const rightActionsRender = () => (
    <Dropdown
      menu={{
        items: [
          {
            key: 'profile',
            label: (
              <div style={{ padding: '4px 0' }}>
                <div style={{ fontWeight: 600 }}>{adminInfo?.username || '管理员'}</div>
                <div style={{ fontSize: 12, color: '#999' }}>
                  {adminInfo?.roles?.includes('super_admin') ? '超级管理员' : adminInfo?.roles?.join(', ')}
                </div>
              </div>
            ),
            icon: <UserOutlined />,
            disabled: true,
          },
          { type: 'divider' as const },
          {
            key: 'logout',
            label: '退出登录',
            icon: <LogoutOutlined />,
            danger: true,
            onClick: handleLogout,
          },
        ],
      }}
    >
      <div style={{
        cursor: 'pointer',
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <Avatar
          size={32}
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          }}
        >
          {adminInfo?.username?.charAt(0)?.toUpperCase() || 'A'}
        </Avatar>
        <span style={{ fontSize: 14 }}>{adminInfo?.username}</span>
      </div>
    </Dropdown>
  )

  return (
    <ProLayout
      title="Ledger Admin"
      logo={<span style={{ fontSize: 22, color: '#1677ff' }}><DashboardOutlined /></span>}
      layout="mix"
      fixSiderbar
      contentWidth="Fluid"
      navTheme="light"
      route={{ path: '/', routes: menuData }}
      location={{ pathname: location.pathname }}
      menuItemRender={(item, dom) => (
        <a onClick={() => item.path && navigate(item.path)}>{dom}</a>
      )}
      rightContentRender={rightActionsRender}
      style={{ minHeight: '100vh' }}
      siderWidth={200}
      waterMarkProps={{ content: '' }}
    >
      <Outlet />
    </ProLayout>
  )
}

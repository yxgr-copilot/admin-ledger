// src/pages/Login/index.tsx
// 管理员登录页面 - 现代化设计
import { LoginForm, ProFormText } from '@ant-design/pro-components'
import { LockOutlined, UserOutlined, DashboardOutlined, TeamOutlined, SafetyCertificateOutlined } from '@ant-design/icons'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { adminLogin } from '@/api/admin'
import { useAuthStore } from '@/store/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  const loginMutation = useMutation({
    mutationFn: adminLogin,
    onSuccess: (data) => {
      login(data.token, {
        id: data.admin_id,
        username: data.username,
        roles: data.roles || [],
        permissions: data.permissions || [],
      })
      message.success('登录成功')
      navigate('/dashboard', { replace: true })
    },
    onError: (error: Error) => {
      message.error(error.message || '登录失败')
    },
  })

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      background: '#f0f2f5',
    }}>
      {/* 左侧装饰区域 */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* 装饰圆形 */}
        <div style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.08)',
          top: -100,
          right: -100,
        }} />
        <div style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
          bottom: -50,
          left: -50,
        }} />

        <div style={{ textAlign: 'center', color: '#fff', zIndex: 1 }}>
          <div style={{ fontSize: 72, marginBottom: 16, color: 'rgba(255,255,255,0.9)' }}>
            <DashboardOutlined />
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, margin: 0, letterSpacing: 2 }}>
            Ledger Admin
          </h1>
          <p style={{ fontSize: 16, opacity: 0.8, marginTop: 12, letterSpacing: 4 }}>
            记账应用管理后台
          </p>
          <div style={{
            marginTop: 40,
            display: 'flex',
            gap: 24,
            justifyContent: 'center',
            fontSize: 13,
            opacity: 0.7,
          }}>
            <span><DashboardOutlined style={{ marginRight: 4 }} />数据大盘</span>
            <span><TeamOutlined style={{ marginRight: 4 }} />用户管理</span>
            <span><SafetyCertificateOutlined style={{ marginRight: 4 }} />RBAC权限</span>
          </div>
        </div>
      </div>

      {/* 右侧登录表单 */}
      <div style={{
        width: 480,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#fff',
      }}>
        <div style={{ width: 360 }}>
          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: '#1a1a1a' }}>
              欢迎回来
            </h2>
            <p style={{ color: '#999', marginTop: 8, fontSize: 14 }}>
              请登录管理员账号
            </p>
          </div>

          <LoginForm
            onFinish={async (values) => {
              await loginMutation.mutateAsync(values as { username: string; password: string })
            }}
            submitter={{
              submitButtonProps: {
                loading: loginMutation.isPending,
                size: 'large',
                style: {
                  width: '100%',
                  height: 44,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                },
              },
            }}
          >
            <ProFormText
              name="username"
              fieldProps={{
                size: 'large',
                prefix: <UserOutlined style={{ color: '#bbb' }} />,
                style: { borderRadius: 8 },
              }}
              placeholder="用户名"
              rules={[{ required: true, message: '请输入用户名' }]}
            />
            <ProFormText.Password
              name="password"
              fieldProps={{
                size: 'large',
                prefix: <LockOutlined style={{ color: '#bbb' }} />,
                style: { borderRadius: 8 },
              }}
              placeholder="密码"
              rules={[{ required: true, message: '请输入密码' }]}
            />
          </LoginForm>

          <div style={{ textAlign: 'center', marginTop: 24, color: '#ccc', fontSize: 12 }}>
            Ledger Admin v1.0.0
          </div>
        </div>
      </div>
    </div>
  )
}

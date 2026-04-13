// src/pages/Login/index.tsx
// 管理员登录页面
// 使用 Ant Design ProForm 表单组件
import { LoginForm, ProFormText } from '@ant-design/pro-components'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { adminLogin } from '@/api/admin'
import { useAuthStore } from '@/store/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)

  // 登录请求（使用 React Query 管理 loading 和错误）
  const loginMutation = useMutation({
    mutationFn: adminLogin,
    onSuccess: (data) => {
      // 后端返回: {token, admin_id, username, roles, permissions}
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
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <div style={{ width: 420 }}>
        <div style={{
          textAlign: 'center',
          marginBottom: 40,
          color: '#fff',
        }}>
          <h1 style={{ fontSize: 32, margin: 0 }}>📒 Ledger Admin</h1>
          <p style={{ opacity: 0.8, marginTop: 8 }}>记账应用管理后台</p>
        </div>

        <LoginForm
          onFinish={async (values) => {
            await loginMutation.mutateAsync(values as { username: string; password: string })
          }}
          submitter={{
            submitButtonProps: {
              loading: loginMutation.isPending,
              size: 'large',
              style: { width: '100%' },
            },
          }}
        >
          <ProFormText
            name="username"
            fieldProps={{
              size: 'large',
              prefix: <UserOutlined />,
            }}
            placeholder="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          />
          <ProFormText.Password
            name="password"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
            }}
            placeholder="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          />
        </LoginForm>
      </div>
    </div>
  )
}

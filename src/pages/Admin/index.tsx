// src/pages/Admin/index.tsx
// 管理员管理页面
import { ProTable, ModalForm, ProFormText, ProFormSelect } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, message, Popconfirm } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getAdminList, createAdmin, updateAdmin, deleteAdmin, getRoleList } from '@/api/admin'
import { formatShortDateTime } from '@/utils/date'

export default function AdminPage() {
  const queryClient = useQueryClient()

  // 获取角色列表（用于下拉选择）
  const { data: roles } = useQuery({
    queryKey: ['roles'],
    queryFn: () => getRoleList(),
  })

  const columns: ProColumns[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 60,
      render: (_, __, index, action) => {
        const { current = 1, pageSize = 20 } = action?.pageInfo || {}
        return (current - 1) * pageSize + index + 1
      },
    },
    { title: '用户名', dataIndex: 'username', copyable: true },
    {
      title: '角色',
      dataIndex: 'roles',
      search: false,
      render: (_, record: any) => record.roles?.map((r: string) => (
        <Tag key={r} color="blue">{r}</Tag>
      )),
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      valueType: 'select',
      valueEnum: {
        1: { text: '正常', status: 'Success' },
        0: { text: '禁用', status: 'Error' },
      },
      render: (_, record: any) => (
        <Tag color={record.status === 1 ? 'success' : 'error'}>
          {record.status === 1 ? '正常' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 170,
      search: false,
      render: (_, r: any) => formatShortDateTime(r.created_at),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: (_, record: any) => [
        <Popconfirm
          key="delete"
          title="确定删除该管理员？"
          onConfirm={async () => {
            await deleteAdmin(record.id)
            message.success('删除成功')
            queryClient.invalidateQueries({ queryKey: ['admin-list'] })
          }}
        >
          <Button type="link" size="small" danger>删除</Button>
        </Popconfirm>,
      ],
    },
  ]

  return (
    <ProTable
      headerTitle="管理员管理"
      columns={columns}
      rowKey="id"
      request={async (params) => {
        const res = await getAdminList({
          page: params.current ?? 1,
          size: params.pageSize ?? 20,
        })
        return { data: res.list || [], total: res.total || 0, success: true }
      }}
      toolBarRender={() => [
        <ModalForm
          key="add"
          title="新增管理员"
          trigger={<Button type="primary" icon={<PlusOutlined />}>新增管理员</Button>}
          onFinish={async (values) => {
            await createAdmin({
              username: values.username,
              password: values.password,
              roles: values.roles,
            })
            message.success('创建成功')
            queryClient.invalidateQueries({ queryKey: ['admin-list'] })
            return true
          }}
        >
          <ProFormText name="username" label="用户名" rules={[{ required: true, min: 3, max: 50 }]} />
          <ProFormText.Password name="password" label="密码" rules={[{ required: true, min: 6 }]} />
          <ProFormSelect
            name="roles"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
            mode="multiple"
            options={(roles || []).map((r: any) => ({ label: r.name, value: r.id }))}
          />
        </ModalForm>,
      ]}
    />
  )
}

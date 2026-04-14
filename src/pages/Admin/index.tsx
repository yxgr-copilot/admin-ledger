// src/pages/Admin/index.tsx
// 管理员管理页面
import { ProTable } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, message, Popconfirm } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { formatShortDateTime } from '@/utils/date'

export default function AdminPage() {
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
    { title: '用户名', dataIndex: 'username' },
    {
      title: '角色',
      dataIndex: 'roles',
      render: (_, record: any) => record.roles?.map((r: string) => (
        <Tag key={r} color="blue">{r}</Tag>
      )),
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (_, record: any) => (
        <Tag color={record.status === 1 ? 'success' : 'error'}>
          {record.status === 1 ? '正常' : '禁用'}
        </Tag>
      ),
    },
    { title: '创建时间', dataIndex: 'created_at', width: 170, render: (_, r: any) => formatShortDateTime(r.created_at) },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: () => [
        <Button key="edit" type="link" size="small">编辑</Button>,
        <Button key="delete" type="link" size="small" danger>删除</Button>,
      ],
    },
  ]

  return (
    <ProTable
      headerTitle="管理员管理"
      columns={columns}
      rowKey="id"
      request={async () => ({ data: [], total: 0, success: true })}
      toolBarRender={() => [
        <Button key="add" type="primary" icon={<PlusOutlined />}>新增管理员</Button>,
      ]}
    />
  )
}

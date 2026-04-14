// src/pages/Role/index.tsx
// 角色管理页面
import { ProTable } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, Popconfirm } from 'antd'
import { PlusOutlined } from '@ant-design/icons'

export default function RolePage() {
  const columns: ProColumns[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 60,
      render: (_, __, index) => index + 1,
    },
    { title: '角色名称', dataIndex: 'name' },
    { title: '标识', dataIndex: 'code', copyable: true },
    { title: '描述', dataIndex: 'description', ellipsis: true },
    {
      title: '类型',
      dataIndex: 'is_preset',
      width: 80,
      render: (_, record: any) => record.is_preset
        ? <Tag color="blue">预设</Tag>
        : <Tag>自定义</Tag>,
    },
    {
      title: '权限数',
      dataIndex: 'permissions',
      width: 80,
      render: (_, record: any) => record.permissions?.length ?? 0,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (_, record: any) => (
        <Tag color={record.status === 1 ? 'success' : 'default'}>
          {record.status === 1 ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: () => [
        <Button key="edit" type="link" size="small">编辑</Button>,
        <Popconfirm key="delete" title="确定删除？">
          <Button type="link" size="small" danger>删除</Button>
        </Popconfirm>,
      ],
    },
  ]

  return (
    <ProTable
      headerTitle="角色管理"
      columns={columns}
      rowKey="id"
      request={async () => ({ data: [], total: 0, success: true })}
      toolBarRender={() => [
        <Button key="add" type="primary" icon={<PlusOutlined />}>新增角色</Button>,
      ]}
    />
  )
}

// src/pages/User/index.tsx
// 用户管理页面
// ProTable 展示用户列表，支持搜索/分页/操作
import { ProTable } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, message, Popconfirm } from 'antd'
import { getUserList, updateUserStatus, deleteUser } from '@/api/admin'
import type { UserItem } from '@/api/admin'

export default function UserPage() {
  // 表格列定义
  const columns: ProColumns<UserItem>[] = [
    { title: 'ID', dataIndex: 'id', width: 80 },
    { title: '用户名', dataIndex: 'username', copyable: true },
    { title: '邮箱', dataIndex: 'email', copyable: true, ellipsis: true },
    { title: '手机号', dataIndex: 'phone', copyable: true },
    {
      title: 'VIP',
      dataIndex: 'vip_level',
      width: 80,
      render: (_, record) => record.vip_level > 0
        ? <Tag color="gold">VIP {record.vip_level}</Tag>
        : <Tag>普通</Tag>,
    },
    {
      title: '设备OS',
      dataIndex: 'device_platform',
      width: 100,
      render: (_, record) => {
        const platform = record.device_platform
        if (!platform) return '-'
        const color = platform === 'ios' ? 'blue' : platform === 'android' ? 'green' : 'default'
        return <Tag color={color}>{platform.toUpperCase()}</Tag>
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (_, record) => (
        <Tag color={record.status === 1 ? 'success' : 'error'}>
          {record.status === 1 ? '正常' : '禁用'}
        </Tag>
      ),
    },
    { title: '注册时间', dataIndex: 'created_at', valueType: 'dateTime', width: 170 },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        <Button
          key="status"
          type="link"
          size="small"
          onClick={() => {
            const newStatus = record.status === 1 ? 0 : 1
            updateUserStatus(record.id, newStatus).then(() => message.success('操作成功'))
          }}
        >
          {record.status === 1 ? '禁用' : '启用'}
        </Button>,
        <Popconfirm
          key="delete"
          title="确定删除该用户及其所有数据？"
          onConfirm={() => {
            deleteUser(record.id).then(() => message.success('删除成功'))
          }}
        >
          <Button type="link" size="small" danger>删除</Button>
        </Popconfirm>,
      ],
    },
  ]

  return (
    <ProTable<UserItem>
      headerTitle="用户管理"
      columns={columns}
      rowKey="id"
      request={async (params) => {
        const res = await getUserList({
          page: params.current ?? 1,
          size: params.pageSize ?? 20,
          keyword: params.keyword,
        })
        return {
          data: res.data.list,
          total: res.data.total,
          success: true,
        }
      }}
      search={{
        labelWidth: 'auto',
      }}
      form={{
        columns: [
          { title: '搜索', dataIndex: 'keyword', fieldProps: { placeholder: '用户名/邮箱/手机号/UUID' } },
        ],
      }}
      toolBarRender={false}
    />
  )
}

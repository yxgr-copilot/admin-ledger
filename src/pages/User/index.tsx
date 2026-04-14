// src/pages/User/index.tsx
// 用户管理页面
// ProTable 展示用户列表，支持搜索/分页/操作
import { ProTable } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, message, Popconfirm } from 'antd'
import { EyeOutlined } from '@ant-design/icons'
import { getUserList, updateUserStatus, deleteUser } from '@/api/admin'
import type { UserItem } from '@/api/admin'
import { formatShortDateTime } from '@/utils/date'
import { useState } from 'react'
import UserDetailDrawer from '@/components/UserDetailDrawer'

export default function UserPage() {
  const [detailId, setDetailId] = useState<number | null>(null)
  // 表格列定义
  const columns: ProColumns<UserItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 60,
      render: (_, __, index, action) => {
        const { current = 1, pageSize = 20 } = action?.pageInfo || {}
        return (current - 1) * pageSize + index + 1
      },
    },
    {
      title: '关键词',
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: '用户名/邮箱/手机号' },
    },
    { title: 'UID', dataIndex: 'uid', width: 100, search: false, copyable: true },
    { title: '用户名', dataIndex: 'username', width: 120, search: false, copyable: true },
    { title: '邮箱', dataIndex: 'email', search: false, copyable: true, ellipsis: true },
    { title: '手机号', dataIndex: 'phone', search: false, copyable: true },
    {
      title: 'VIP',
      dataIndex: 'vip_level',
      width: 80,
      valueType: 'select',
      valueEnum: {
        0: { text: '普通用户', status: 'Default' },
        1: { text: '月度VIP', status: 'Warning' },
        2: { text: '年度VIP', status: 'Success' },
      },
      render: (_, record) => record.vip_level > 0
        ? <Tag color="gold">VIP {record.vip_level}</Tag>
        : <Tag>普通</Tag>,
    },
    {
      title: '设备OS',
      dataIndex: 'device_platform',
      width: 100,
      valueType: 'select',
      valueEnum: {
        ios: { text: 'iOS', status: 'Processing' },
        android: { text: 'Android', status: 'Success' },
        other: { text: '其他', status: 'Default' },
      },
      render: (_, record) => {
        const platform = record.device_platform
        if (!platform || platform === '-') return '-'
        const color = platform === 'ios' ? 'blue' : platform === 'android' ? 'green' : 'default'
        return <Tag color={color}>{platform.toUpperCase()}</Tag>
      },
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
      render: (_, record) => (
        <Tag color={record.status === 1 ? 'success' : 'error'}>
          {record.status === 1 ? '正常' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '注册时间',
      dataIndex: 'created_at',
      width: 170,
      valueType: 'dateRange',
      search: {
        transform: (value) => ({ start_date: value?.[0], end_date: value?.[1] }),
      },
      render: (_, r) => formatShortDateTime(r.created_at),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 180,
      render: (_, record) => [
        <Button
          key="detail"
          type="link"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => setDetailId(record.id)}
        >
          详情
        </Button>,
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
    <>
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
          data: res.list || [],
          total: res.total || 0,
          success: true,
        }
      }}
      search={{
        labelWidth: 'auto',
      }}
      toolBarRender={false}
    />
      <UserDetailDrawer
        userId={detailId}
        open={detailId !== null}
        onClose={() => setDetailId(null)}
      />
    </>
  )
}

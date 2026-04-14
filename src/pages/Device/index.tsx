// src/pages/Device/index.tsx
// 设备管理页面
import { ProTable } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Tag } from 'antd'
import { getDeviceList } from '@/api/admin'
import { formatShortDateTime } from '@/utils/date'

export default function DevicePage() {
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
    {
      title: '关键词',
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: '设备型号/UUID/用户名' },
    },
    {
      title: '平台',
      dataIndex: 'platform',
      width: 80,
      valueType: 'select',
      valueEnum: {
        ios: { text: 'iOS', status: 'Processing' },
        android: { text: 'Android', status: 'Success' },
        other: { text: '其他', status: 'Default' },
      },
      render: (_, record: any) => {
        const p = record.platform
        if (!p) return '-'
        const color = p === 'ios' ? 'blue' : p === 'android' ? 'green' : 'default'
        return <Tag color={color}>{p.toUpperCase()}</Tag>
      },
    },
    {
      title: '设备型号',
      dataIndex: 'device_model',
      width: 150,
      search: false,
      ellipsis: true,
    },
    {
      title: '系统版本',
      dataIndex: 'os_version',
      width: 100,
      search: false,
    },
    {
      title: 'App版本',
      dataIndex: 'app_version',
      width: 80,
      search: false,
    },
    {
      title: '关联用户',
      dataIndex: 'user_uid',
      width: 100,
      search: false,
      render: (_, record: any) => {
        if (record.user_uid) {
          return (
            <span>
              <Tag color="blue">{record.user_uid}</Tag>
              {record.user_username && (
                <span style={{ fontSize: 12, color: '#999', marginLeft: 4 }}>{record.user_username}</span>
              )}
            </span>
          )
        }
        return <Tag>匿名</Tag>
      },
    },
    {
      title: '登录状态',
      dataIndex: 'login_status',
      width: 80,
      search: false,
      render: (_, record: any) => (
        <Tag color={record.user_id ? 'success' : 'default'}>
          {record.user_id ? '已登录' : '匿名'}
        </Tag>
      ),
    },
    {
      title: 'UUID',
      dataIndex: 'uuid',
      width: 200,
      search: false,
      copyable: true,
      ellipsis: true,
    },
    {
      title: '最后活跃',
      dataIndex: 'last_active_at',
      width: 160,
      search: false,
      render: (_, r: any) => formatShortDateTime(r.last_active_at),
    },
    {
      title: '注册时间',
      dataIndex: 'created_at',
      width: 160,
      search: false,
      render: (_, r: any) => formatShortDateTime(r.created_at),
    },
  ]

  return (
    <ProTable
      headerTitle="设备管理"
      columns={columns}
      rowKey="id"
      request={async (params) => {
        const res = await getDeviceList({
          page: params.current ?? 1,
          size: params.pageSize ?? 20,
          platform: params.platform,
          keyword: params.keyword,
        })
        return { data: res.list || [], total: res.total || 0, success: true }
      }}
      toolBarRender={false}
    />
  )
}

// src/components/UserDetailDrawer/index.tsx
// 用户详情抽屉
// 展示用户基本信息、设备列表、记账记录、自定义分类
import { Drawer, Descriptions, Table, Tag, Tabs, Spin } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { getUserDetail, getUserRecords, getUserCategories } from '@/api/admin'
import { formatShortDateTime, formatDate } from '@/utils/date'

interface Props {
  userId: number | null
  open: boolean
  onClose: () => void
}

export default function UserDetailDrawer({ userId, open, onClose }: Props) {
  // 用户详情
  const { data: detail, isLoading } = useQuery({
    queryKey: ['user-detail', userId],
    queryFn: () => getUserDetail(userId!),
    enabled: !!userId && open,
  })

  // 用户记录
  const { data: records } = useQuery({
    queryKey: ['user-records', userId],
    queryFn: () => getUserRecords(userId!, { page: 1, size: 50 }),
    enabled: !!userId && open,
  })

  // 自定义分类
  const { data: categories } = useQuery({
    queryKey: ['user-categories', userId],
    queryFn: () => getUserCategories(userId!),
    enabled: !!userId && open,
  })

  const user = (detail as any)?.user || {}
  const devices = (detail as any)?.devices || []

  return (
    <Drawer
      title="用户详情"
      width={680}
      open={open}
      onClose={onClose}
      destroyOnClose
    >
      <Spin spinning={isLoading}>
        <Tabs
          items={[
            {
              key: 'info',
              label: '基本信息',
              children: (
                <Descriptions column={2} bordered size="small">
                  <Descriptions.Item label="UID">{user.uid}</Descriptions.Item>
                  <Descriptions.Item label="ID">{user.id}</Descriptions.Item>
                  <Descriptions.Item label="用户名">{user.username || '-'}</Descriptions.Item>
                  <Descriptions.Item label="邮箱">{user.email || '-'}</Descriptions.Item>
                  <Descriptions.Item label="手机号">{user.phone || '-'}</Descriptions.Item>
                  <Descriptions.Item label="VIP">
                    {user.vip_level > 0
                      ? <Tag color="gold">VIP {user.vip_level}</Tag>
                      : <Tag>普通</Tag>}
                  </Descriptions.Item>
                  <Descriptions.Item label="状态">
                    <Tag color={user.status === 1 ? 'success' : 'error'}>
                      {user.status === 1 ? '正常' : '禁用'}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="注册时间">
                    {formatShortDateTime(user.created_at)}
                  </Descriptions.Item>
                </Descriptions>
              ),
            },
            {
              key: 'devices',
              label: `设备 (${devices.length})`,
              children: (
                <Table
                  size="small"
                  rowKey="id"
                  pagination={false}
                  dataSource={devices}
                  columns={[
                    {
                      title: '平台',
                      dataIndex: 'platform',
                      width: 80,
                      render: (v: string) => {
                        const color = v === 'ios' ? 'blue' : v === 'android' ? 'green' : 'default'
                        return <Tag color={color}>{v?.toUpperCase()}</Tag>
                      },
                    },
                    { title: '型号', dataIndex: 'device_model' },
                    { title: '系统版本', dataIndex: 'os_version', width: 100 },
                    { title: 'App版本', dataIndex: 'app_version', width: 80 },
                    {
                      title: '最后活跃',
                      dataIndex: 'last_active_at',
                      width: 150,
                      render: (v: string) => formatShortDateTime(v),
                    },
                  ]}
                />
              ),
            },
            {
              key: 'records',
              label: `记录 (${records?.total || 0})`,
              children: (
                <Table
                  size="small"
                  rowKey="id"
                  pagination={false}
                  dataSource={records?.list || []}
                  columns={[
                    {
                      title: '类型',
                      dataIndex: 'type',
                      width: 60,
                      render: (v: string) => (
                        <Tag color={v === 'income' ? 'green' : 'red'}>
                          {v === 'income' ? '收入' : '支出'}
                        </Tag>
                      ),
                    },
                    { title: '标题', dataIndex: 'title', ellipsis: true },
                    {
                      title: '金额',
                      dataIndex: 'amount',
                      width: 100,
                      render: (v: string, r: any) => (
                        <span style={{ color: r.type === 'income' ? '#52c41a' : '#ff4d4f', fontWeight: 'bold' }}>
                          {r.type === 'income' ? '+' : '-'}¥{Number(v).toFixed(2)}
                        </span>
                      ),
                    },
                    { title: '分类', dataIndex: 'category_name', width: 80 },
                    {
                      title: '日期',
                      dataIndex: 'record_date',
                      width: 110,
                      render: (v: string) => formatDate(v),
                    },
                  ]}
                />
              ),
            },
            {
              key: 'categories',
              label: `自定义分类 (${(categories as any[] || []).length})`,
              children: (
                <Table
                  size="small"
                  rowKey="id"
                  pagination={false}
                  dataSource={categories as any[] || []}
                  columns={[
                    { title: '名称', dataIndex: 'name' },
                    { title: '图标', dataIndex: 'icon' },
                    {
                      title: '类型',
                      dataIndex: 'type',
                      render: (v: string) => (
                        <Tag color={v === 'income' ? 'green' : 'red'}>
                          {v === 'income' ? '收入' : '支出'}
                        </Tag>
                      ),
                    },
                  ]}
                />
              ),
            },
          ]}
        />
      </Spin>
    </Drawer>
  )
}

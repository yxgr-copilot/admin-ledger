// src/pages/Record/index.tsx
// 记录管理页面
import { ProTable, ModalForm, ProFormText, ProFormDigit, ProFormSelect } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, message, Popconfirm } from 'antd'
import { EditOutlined } from '@ant-design/icons'
import { getRecordList, deleteRecord } from '@/api/admin'
import type { RecordItem } from '@/api/admin'
import { formatDate } from '@/utils/date'

export default function RecordPage() {
  const columns: ProColumns<RecordItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 60,
      render: (_, __, index, action) => {
        const { current = 1, pageSize = 20 } = action?.pageInfo || {}
        return (current - 1) * pageSize + index + 1
      },
    },
    { title: '用户', dataIndex: 'username', width: 120, search: false },
    {
      title: '关键词',
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: '搜索标题' },
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 80,
      valueType: 'select',
      valueEnum: {
        income: { text: '收入', status: 'Success' },
        expense: { text: '支出', status: 'Error' },
      },
      render: (_, record) => (
        <Tag color={record.type === 'income' ? 'green' : 'red'}>
          {record.type === 'income' ? '收入' : '支出'}
        </Tag>
      ),
    },
    {
      title: '金额',
      dataIndex: 'amount',
      width: 120,
      search: false,
      render: (_, record) => (
        <span style={{ color: record.type === 'income' ? '#52c41a' : '#ff4d4f', fontWeight: 'bold' }}>
          {record.type === 'income' ? '+' : '-'}¥{Number(record.amount).toFixed(2)}
        </span>
      ),
    },
    { title: '分类', dataIndex: 'category_name', width: 100, search: false },
    {
      title: '日期',
      dataIndex: 'record_date',
      width: 140,
      valueType: 'dateRange',
      search: {
        transform: (value) => ({ start_date: value?.[0], end_date: value?.[1] }),
      },
      render: (_, r) => formatDate(r.record_date),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 120,
      render: (_, record) => [
        <ModalForm
          key="edit"
          title="编辑记录"
          trigger={<Button type="link" size="small" icon={<EditOutlined />}>编辑</Button>}
          initialValues={{
            title: record.title,
            amount: Number(record.amount),
            note: record.note,
          }}
          onFinish={async () => {
            message.success('编辑功能待实现（需后端支持管理员编辑记录接口）')
            return true
          }}
        >
          <ProFormText name="title" label="标题" rules={[{ required: true }]} />
          <ProFormDigit name="amount" label="金额" rules={[{ required: true }]} />
          <ProFormText name="note" label="备注" />
        </ModalForm>,
        <Popconfirm
          title="确定删除？"
          onConfirm={() => deleteRecord(record.id).then(() => message.success('删除成功'))}
        >
          <Button type="link" size="small" danger>删除</Button>
        </Popconfirm>,
      ],
    },
  ]

  return (
    <ProTable<RecordItem>
      headerTitle="记录管理"
      columns={columns}
      rowKey="id"
      request={async (params) => {
        const res = await getRecordList({
          page: params.current ?? 1,
          size: params.pageSize ?? 20,
          type: params.type,
        })
        return { data: res.list || [], total: res.total || 0, success: true }
      }}
    />
  )
}

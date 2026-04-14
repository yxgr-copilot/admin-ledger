// src/pages/Category/index.tsx
// 分类管理页面
import { ProTable, ModalForm, ProFormText, ProFormSelect } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, message, Popconfirm } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { getCategoryList, createCategory, updateCategory, deleteCategory } from '@/api/admin'
import type { CategoryItem } from '@/api/admin'

export default function CategoryPage() {
  const columns: ProColumns<CategoryItem>[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 60,
      render: (_, __, index) => index + 1,
    },
    { title: '名称', dataIndex: 'name' },
    { title: '图标', dataIndex: 'icon', width: 120 },
    {
      title: '类型',
      dataIndex: 'type',
      width: 80,
      render: (_, record) => (
        <Tag color={record.type === 'income' ? 'green' : 'red'}>
          {record.type === 'income' ? '收入' : '支出'}
        </Tag>
      ),
    },
    { title: '排序', dataIndex: 'sort_order', width: 80 },
    {
      title: '类型',
      dataIndex: 'is_default',
      width: 80,
      render: (_, record) => record.is_default
        ? <Tag color="blue">预设</Tag>
        : <Tag>自定义</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (_, record) => (
        <Tag color={record.status === 1 ? 'success' : 'default'}>
          {record.status === 1 ? '启用' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      render: (_, record) => [
        <Button key="edit" type="link" size="small">编辑</Button>,
        <Popconfirm key="delete" title="确定删除？">
          <Button type="link" size="small" danger>删除</Button>
        </Popconfirm>,
      ],
    },
  ]

  return (
    <ProTable<CategoryItem>
      headerTitle="分类管理"
      columns={columns}
      rowKey="id"
      request={async () => {
        const list = await getCategoryList()
        return {
          data: list || [],
          total: (list || []).length,
          success: true,
        }
      }}
      toolBarRender={() => [
        <ModalForm
          key="add"
          title="新增分类"
          trigger={<Button type="primary" icon={<PlusOutlined />}>新增分类</Button>}
          onFinish={async (values) => {
            await createCategory(values as { name: string; icon: string; type: string })
            message.success('创建成功')
            return true
          }}
        >
          <ProFormText name="name" label="名称" rules={[{ required: true }]} />
          <ProFormText name="icon" label="图标" rules={[{ required: true }]} />
          <ProFormSelect name="type" label="类型" rules={[{ required: true }]}
            options={[{ label: '支出', value: 'expense' }, { label: '收入', value: 'income' }]}
          />
        </ModalForm>,
      ]}
    />
  )
}

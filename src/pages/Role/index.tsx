// src/pages/Role/index.tsx
// 角色管理页面
import { ProTable, ModalForm, ProFormText, ProFormSelect } from '@ant-design/pro-components'
import type { ProColumns } from '@ant-design/pro-components'
import { Button, Tag, Popconfirm, message } from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getRoleList, createRole, updateRole, deleteRole, getPermissionList } from '@/api/admin'

export default function RolePage() {
  const queryClient = useQueryClient()

  // 获取权限列表（用于创建角色时勾选）
  const { data: permissionGroups } = useQuery({
    queryKey: ['permissions'],
    queryFn: () => getPermissionList(),
  })

  // 将权限分组展平为 options
  const permissionOptions = (permissionGroups || []).flatMap((g: any) =>
    g.permissions.map((p: any) => ({
      label: `${g.module} - ${p.name}`,
      value: p.id,
    }))
  )

  const columns: ProColumns[] = [
    {
      title: '序号',
      valueType: 'index',
      width: 60,
      render: (_, __, index) => index + 1,
    },
    { title: '角色名称', dataIndex: 'name' },
    { title: '标识', dataIndex: 'code', copyable: true, search: false },
    { title: '描述', dataIndex: 'description', ellipsis: true, search: false },
    {
      title: '类型',
      dataIndex: 'is_preset',
      width: 80,
      search: false,
      render: (_, record: any) => record.is_preset
        ? <Tag color="blue">预设</Tag>
        : <Tag>自定义</Tag>,
    },
    {
      title: '权限数',
      dataIndex: 'permissions',
      width: 80,
      search: false,
      render: (_, record: any) => record.permissions?.length ?? 0,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      valueType: 'select',
      valueEnum: {
        1: { text: '启用', status: 'Success' },
        0: { text: '禁用', status: 'Default' },
      },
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
      render: (_, record: any) => {
        if (record.is_preset) {
          return <Tag color="blue">预设</Tag>
        }
        return [
          <ModalForm
            key="edit"
            title="编辑角色"
            trigger={<Button type="link" size="small">编辑</Button>}
            initialValues={{
              name: record.name,
              description: record.description,
              permissions: record.permissions,
            }}
            onFinish={async (values) => {
              await updateRole(record.id, {
                name: values.name,
                description: values.description,
                permissions: values.permissions,
              })
              message.success('更新成功')
              queryClient.invalidateQueries({ queryKey: ['role-list'] })
              return true
            }}
          >
            <ProFormText name="name" label="角色名称" rules={[{ required: true }]} />
            <ProFormText name="description" label="描述" />
            <ProFormSelect
              name="permissions"
              label="权限"
              mode="multiple"
              options={permissionOptions}
            />
          </ModalForm>,
          <Popconfirm
            key="delete"
            title="确定删除该角色？"
            onConfirm={async () => {
              await deleteRole(record.id)
              message.success('删除成功')
              queryClient.invalidateQueries({ queryKey: ['role-list'] })
            }}
          >
            <Button type="link" size="small" danger>删除</Button>
          </Popconfirm>,
        ]
      },
    },
  ]

  return (
    <ProTable
      headerTitle="角色管理"
      columns={columns}
      rowKey="id"
      request={async () => {
        const res = await getRoleList()
        return { data: res || [], total: (res || []).length, success: true }
      }}
      toolBarRender={() => [
        <ModalForm
          key="add"
          title="新增角色"
          trigger={<Button type="primary" icon={<PlusOutlined />}>新增角色</Button>}
          onFinish={async (values) => {
            await createRole({
              name: values.name,
              code: values.code,
              description: values.description || '',
              permissions: values.permissions || [],
            })
            message.success('创建成功')
            queryClient.invalidateQueries({ queryKey: ['role-list'] })
            return true
          }}
        >
          <ProFormText name="name" label="角色名称" rules={[{ required: true }]} />
          <ProFormText name="code" label="标识" rules={[{ required: true }]} placeholder="如: editor" />
          <ProFormText name="description" label="描述" />
          <ProFormSelect
            name="permissions"
            label="权限"
            mode="multiple"
            options={permissionOptions}
          />
        </ModalForm>,
      ]}
    />
  )
}

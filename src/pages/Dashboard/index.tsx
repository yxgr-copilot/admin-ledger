// src/pages/Dashboard/index.tsx
// 数据大盘页面
// 显示概览数据卡片 + 趋势图表 + 设备统计
import { useQuery } from '@tanstack/react-query'
import { Card, Col, Row, Statistic, Spin } from 'antd'
import { getDashboard } from '@/api/admin'

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => getDashboard().then((res: any) => res.data),
  })

  return (
    <div>
      <h2>数据大盘</h2>
      <Spin spinning={isLoading}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic title="总用户数" value={data?.total_users ?? 0} />
              <Statistic title="今日新增" value={data?.today_new_users ?? 0} valueStyle={{ fontSize: 14, color: '#52c41a' }} />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic title="总记录数" value={data?.total_records ?? 0} />
              <Statistic title="今日新增" value={data?.today_new_records ?? 0} valueStyle={{ fontSize: 14, color: '#52c41a' }} />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic title="总收入" value={data?.total_income ?? 0} prefix="¥" precision={2} valueStyle={{ color: '#52c41a' }} />
              <Statistic title="总支出" value={data?.total_expense ?? 0} prefix="¥" precision={2} valueStyle={{ color: '#ff4d4f', fontSize: 14 }} />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic title="总设备数" value={data?.total_devices ?? 0} />
              <Statistic title="已登录" value={data?.logged_in_devices ?? 0} valueStyle={{ fontSize: 14, color: '#1677ff' }} />
              <Statistic title="未登录" value={data?.anonymous_devices ?? 0} valueStyle={{ fontSize: 14, color: '#999' }} />
            </Card>
          </Col>
        </Row>
      </Spin>
      {/* TODO: 趋势图表（ECharts）、分类占比、设备分布 */}
    </div>
  )
}

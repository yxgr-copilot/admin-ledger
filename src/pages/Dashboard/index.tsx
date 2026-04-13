// src/pages/Dashboard/index.tsx
// 数据大盘 - 现代化设计
// 包含：概览卡片、趋势图表、分类占比、设备统计
import { useQuery } from '@tanstack/react-query'
import { Card, Col, Row, Statistic, Spin, Segmented, Space, Tag } from 'antd'
import {
  UserOutlined,
  FileTextOutlined,
  DollarOutlined,
  MobileOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  LineChartOutlined,
  AccountBookOutlined,
  PieChartOutlined,
} from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'
import { getDashboard, getDashboardTrend, getDashboardCategory, getDashboardDevice } from '@/api/admin'
import { useState } from 'react'

// 渐变色常量
const colors = {
  blue: '#4f8cff',
  purple: '#7c5cfc',
  green: '#36cfc9',
  red: '#ff6b6b',
  orange: '#ffa940',
  pink: '#f759ab',
  cyan: '#13c2c2',
}

export default function DashboardPage() {
  const [trendRange, setTrendRange] = useState<string>('30天')
  const [categoryType, setCategoryType] = useState<string>('expense')

  // 概览数据
  const { data: overview, isLoading: loadingOverview } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => getDashboard() as any,
  })

  // 趋势数据
  const { data: trend, isLoading: loadingTrend } = useQuery({
    queryKey: ['dashboard-trend'],
    queryFn: () => getDashboardTrend({}) as any,
  })

  // 分类占比
  const { data: categoryData } = useQuery({
    queryKey: ['dashboard-category', categoryType],
    queryFn: () => {
      const req = getDashboardCategory as any
      return req({ year: 2025, month: 4, type: categoryType })
    },
  })

  // 设备分布
  const { data: deviceData } = useQuery({
    queryKey: ['dashboard-device'],
    queryFn: () => getDashboardDevice() as any,
  })

  // 概览卡片数据
  const cards = [
    {
      title: '总用户',
      value: overview?.total_users ?? 0,
      today: overview?.today_new_users ?? 0,
      icon: <UserOutlined />,
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#667eea',
    },
    {
      title: '总记录',
      value: overview?.total_records ?? 0,
      today: overview?.today_new_records ?? 0,
      icon: <FileTextOutlined />,
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      color: '#f093fb',
    },
    {
      title: '总收入',
      value: overview?.total_income ?? 0,
      prefix: '¥',
      icon: <ArrowDownOutlined />,
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      color: '#4facfe',
    },
    {
      title: '总支出',
      value: overview?.total_expense ?? 0,
      prefix: '¥',
      icon: <ArrowUpOutlined />,
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      color: '#fa709a',
    },
    {
      title: '总设备',
      value: overview?.total_devices ?? 0,
      icon: <MobileOutlined />,
      gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
      color: '#a18cd1',
    },
    {
      title: '当前结余',
      value: overview?.total_balance ?? 0,
      prefix: '¥',
      icon: <DollarOutlined />,
      gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      color: '#84fab0',
    },
  ]

  // 格式化日期标签（截取 YYYY-MM-DD 部分）
  const formatLabels = (items: any[] | undefined) =>
    (items || []).map((t: any) => {
      const label = t.label || ''
      return label.length > 10 ? label.substring(0, 10) : label
    })

  // 趋势图配置
  const trendOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#eee',
      textStyle: { color: '#333' },
    },
    legend: {
      data: ['用户注册', '记录数量'],
      top: 10,
      textStyle: { color: '#666' },
    },
    grid: { left: 40, right: 16, top: 50, bottom: 20 },
    xAxis: {
      type: 'category',
      data: formatLabels(trend?.user_trend),
      axisLine: { lineStyle: { color: '#eee' } },
      axisLabel: { color: '#999', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#f5f5f5' } },
      axisLabel: { color: '#999' },
    },
    series: [
      {
        name: '用户注册',
        type: 'line',
        smooth: true,
        data: trend?.user_trend?.map((t: any) => t.count) || [],
        lineStyle: { width: 3, color: colors.blue },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(79,140,255,0.3)' },
              { offset: 1, color: 'rgba(79,140,255,0.02)' },
            ],
          },
        },
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: { color: colors.blue },
      },
      {
        name: '记录数量',
        type: 'line',
        smooth: true,
        data: trend?.record_trend?.map((t: any) => t.count) || [],
        lineStyle: { width: 3, color: colors.purple },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(124,92,252,0.3)' },
              { offset: 1, color: 'rgba(124,92,252,0.02)' },
            ],
          },
        },
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: { color: colors.purple },
      },
    ],
  }

  // 收支趋势图
  const incomeExpenseOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#eee',
      textStyle: { color: '#333' },
      formatter: (params: any) => {
        let result = `<strong>${params[0].axisValue}</strong><br/>`
        params.forEach((p: any) => {
          result += `${p.marker} ${p.seriesName}: ¥${p.value?.toFixed(2) || 0}<br/>`
        })
        return result
      },
    },
    legend: { data: ['收入', '支出'], top: 10, textStyle: { color: '#666' } },
    grid: { left: 50, right: 16, top: 50, bottom: 20 },
    xAxis: {
      type: 'category',
      data: formatLabels(trend?.income_trend),
      axisLine: { lineStyle: { color: '#eee' } },
      axisLabel: { color: '#999', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#f5f5f5' } },
      axisLabel: { color: '#999', formatter: (v: number) => `¥${v}` },
    },
    series: [
      {
        name: '收入',
        type: 'bar',
        data: trend?.income_trend?.map((t: any) => t.amount) || [],
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#52c41a' },
              { offset: 1, color: '#95de64' },
            ],
          },
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: '35%',
      },
      {
        name: '支出',
        type: 'bar',
        data: trend?.expense_trend?.map((t: any) => t.amount) || [],
        itemStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: '#ff6b6b' },
              { offset: 1, color: '#ffa8a8' },
            ],
          },
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: '35%',
      },
    ],
  }

  // 分类饼图
  const categoryOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#eee',
      textStyle: { color: '#333' },
      formatter: '{b}: ¥{c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 20,
      top: 'center',
      textStyle: { color: '#666', fontSize: 12 },
    },
    series: [
      {
        type: 'pie',
        radius: ['45%', '75%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: true,
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold' },
        },
        data: (categoryData || []).map((item: any, i: number) => ({
          value: item.amount,
          name: item.name,
          itemStyle: {
            color: [colors.blue, colors.purple, colors.green, colors.orange, colors.pink, colors.cyan, colors.red][i % 7],
          },
        })),
      },
    ],
  }

  // 设备分布图
  const deviceOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255,255,255,0.95)',
      borderColor: '#eee',
      textStyle: { color: '#333' },
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '80%'],
        center: ['50%', '50%'],
        label: {
          show: true,
          position: 'center',
          formatter: () => `{title|总设备}\n{value|${overview?.total_devices || 0}}`,
          rich: {
            title: { fontSize: 14, color: '#999', lineHeight: 24 },
            value: { fontSize: 28, fontWeight: 'bold', color: '#333', lineHeight: 40 },
          },
        },
        emphasis: { label: { show: true } },
        data: (deviceData || []).map((item: any, i: number) => ({
          value: item.count,
          name: item.platform === 'ios' ? 'iOS' : item.platform === 'android' ? 'Android' : '其他',
          itemStyle: {
            color: item.platform === 'ios' ? colors.blue : item.platform === 'android' ? colors.green : colors.orange,
          },
        })),
      },
    ],
  }

  return (
    <div>
      {/* ===== 概览卡片 ===== */}
      <Row gutter={[16, 16]}>
        {cards.map((card, index) => (
          <Col xs={24} sm={12} md={8} lg={4} key={index}>
            <Card
              bordered={false}
              style={{
                background: card.gradient,
                borderRadius: 16,
                overflow: 'hidden',
                position: 'relative',
                height: 130,
              }}
              bodyStyle={{ padding: '20px 20px 16px', height: '100%' }}
            >
              <div style={{
                position: 'absolute',
                right: -10,
                top: -10,
                fontSize: 60,
                opacity: 0.15,
                color: '#fff',
              }}>
                {card.icon}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, marginBottom: 8 }}>
                {card.title}
              </div>
              <div style={{ color: '#fff', fontSize: 28, fontWeight: 700, fontFamily: 'DIN Alternate, sans-serif' }}>
                {card.prefix}{typeof card.value === 'number' && card.prefix
                  ? card.value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                  : card.value}
              </div>
              {card.today !== undefined && (
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4 }}>
                  今日 +{card.today}
                </div>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      {/* ===== 图表区域 ===== */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        {/* 用户/记录趋势 */}
        <Col xs={24} lg={12}>
          <Card
            title={<span style={{ fontWeight: 600 }}><LineChartOutlined style={{ marginRight: 6 }} />用户 & 记录趋势</span>}
            bordered={false}
            style={{ borderRadius: 16 }}
            bodyStyle={{ padding: '12px 16px 8px' }}
            extra={
              <Segmented
                options={['7天', '30天', '全部']}
                size="small"
                value={trendRange}
                onChange={(v) => setTrendRange(v as string)}
              />
            }
          >
            <Spin spinning={loadingTrend}>
              <ReactECharts option={trendOption} style={{ height: 300 }} />
            </Spin>
          </Card>
        </Col>

        {/* 收支趋势 */}
        <Col xs={24} lg={12}>
          <Card
            title={<span style={{ fontWeight: 600 }}><AccountBookOutlined style={{ marginRight: 6 }} />收支趋势</span>}
            bordered={false}
            style={{ borderRadius: 16 }}
            bodyStyle={{ padding: '12px 16px 8px' }}
          >
            <Spin spinning={loadingTrend}>
              <ReactECharts option={incomeExpenseOption} style={{ height: 300 }} />
            </Spin>
          </Card>
        </Col>

        {/* 分类占比 */}
        <Col xs={24} lg={12}>
          <Card
            title={<span style={{ fontWeight: 600 }}><PieChartOutlined style={{ marginRight: 6 }} />分类占比</span>}
            bordered={false}
            style={{ borderRadius: 16 }}
            bodyStyle={{ padding: '12px 16px 8px' }}
            extra={
              <Segmented
                options={[
                  { label: '支出', value: 'expense' },
                  { label: '收入', value: 'income' },
                ]}
                size="small"
                value={categoryType}
                onChange={(v) => setCategoryType(v as string)}
              />
            }
          >
            <ReactECharts option={categoryOption} style={{ height: 300 }} />
          </Card>
        </Col>

        {/* 设备分布 */}
        <Col xs={24} lg={12}>
          <Card
            title={<span style={{ fontWeight: 600 }}><MobileOutlined style={{ marginRight: 6 }} />设备分布</span>}
            bordered={false}
            style={{ borderRadius: 16 }}
            bodyStyle={{ padding: '12px 16px 8px' }}
            extra={
              <Space>
                {(deviceData || []).map((d: any) => (
                  <Tag
                    key={d.platform}
                    color={d.platform === 'ios' ? 'blue' : d.platform === 'android' ? 'green' : 'default'}
                  >
                    {d.platform === 'ios' ? 'iOS' : d.platform === 'android' ? 'Android' : '其他'}: {d.count}
                  </Tag>
                ))}
              </Space>
            }
          >
            <ReactECharts option={deviceOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      {/* ===== 设备统计详情 ===== */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} md={8}>
          <Card
            bordered={false}
            style={{
              borderRadius: 16,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
            bodyStyle={{ padding: 24 }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.8)' }}>已登录设备</span>}
              value={overview?.logged_in_devices ?? 0}
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
              suffix={<span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>台</span>}
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card
            bordered={false}
            style={{
              borderRadius: 16,
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            }}
            bodyStyle={{ padding: 24 }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.8)' }}>匿名设备</span>}
              value={overview?.anonymous_devices ?? 0}
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
              suffix={<span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>台</span>}
            />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card
            bordered={false}
            style={{
              borderRadius: 16,
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            }}
            bodyStyle={{ padding: 24 }}
          >
            <Statistic
              title={<span style={{ color: 'rgba(255,255,255,0.8)' }}>登录率</span>}
              value={
                overview?.total_devices
                  ? ((overview.logged_in_devices / overview.total_devices) * 100).toFixed(1)
                  : '0'
              }
              valueStyle={{ color: '#fff', fontSize: 36, fontWeight: 700 }}
              suffix={<span style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>%</span>}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

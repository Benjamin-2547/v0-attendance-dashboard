'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  Clock,
  MapPin,
  AlertCircle,
  Calendar,
  TrendingUp,
  UserCheck,
  UserX,
} from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts'

const attendanceData = [
  { name: 'Present', value: 432, color: 'hsl(var(--chart-1))' },
  { name: 'Late', value: 23, color: 'hsl(var(--chart-3))' },
  { name: 'Leave', value: 15, color: 'hsl(var(--chart-2))' },
  { name: 'Absent', value: 8, color: 'hsl(var(--chart-5))' },
]

const shiftData = [
  { shift: 'Day Shift', time: '07:30-16:30', count: 156, status: 'active' },
  { shift: 'Shift 1', time: '08:00-16:00', count: 142, status: 'active' },
  { shift: 'Shift 2', time: '16:00-24:00', count: 89, status: 'active' },
  { shift: 'Shift 3', time: '00:00-08:00', count: 45, status: 'complete' },
]

const chartConfig = {
  present: {
    label: 'Present',
    color: 'hsl(var(--chart-1))',
  },
  late: {
    label: 'Late',
    color: 'hsl(var(--chart-3))',
  },
  leave: {
    label: 'Leave',
    color: 'hsl(var(--chart-2))',
  },
  absent: {
    label: 'Absent',
    color: 'hsl(var(--chart-5))',
  },
}

export default function DailyDashboard() {
  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Good Morning, John
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your workforce today
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">478</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-chart-1">+2.5%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <UserCheck className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-1">432</div>
            <p className="text-xs text-muted-foreground">90.4% attendance rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
            <Calendar className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-2">15</div>
            <p className="text-xs text-muted-foreground">3 emergency leaves</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alerts</CardTitle>
            <AlertCircle className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-5">31</div>
            <p className="text-xs text-muted-foreground">23 late, 8 absent</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Shift Breakdown */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Shift Distribution</CardTitle>
            <CardDescription>Real-time headcount by shift</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {shiftData.map((shift, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent/50"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                    <Clock className="size-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">{shift.shift}</div>
                    <div className="text-sm text-muted-foreground">{shift.time}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={shift.status === 'active' ? 'default' : 'secondary'}>
                    {shift.status}
                  </Badge>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{shift.count}</div>
                    <div className="text-xs text-muted-foreground">employees</div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
            <CardDescription>Today's attendance breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {attendanceData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div
                    className="size-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}:</span>
                  <span className="text-sm font-semibold">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location Breakdown */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Onsite</CardTitle>
              <CardDescription>Working on premises</CardDescription>
            </div>
            <MapPin className="size-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">398</div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[92%] bg-primary" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">92% of present employees</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Offsite</CardTitle>
              <CardDescription>Field work & remote</CardDescription>
            </div>
            <MapPin className="size-5 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">34</div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[8%] bg-chart-2" />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">8% of present employees</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

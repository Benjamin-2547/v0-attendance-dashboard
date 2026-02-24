'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Users,
  Clock,
  MapPin,
  Calendar,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell } from 'recharts'

const totalEmployees = 478
const onTime = 432
const late = 23
const absentLeave = 15 + 8

const attendanceData = [
  { name: 'On Time', value: onTime, color: '#3b82f6' },
  { name: 'Late (>15m)', value: late, color: '#eab308' },
  { name: 'Absent / Leave', value: absentLeave, color: '#ef4444' },
]

const presentPct = Math.round((onTime / totalEmployees) * 100)

const totalShift = 156 + 142 + 89 + 45

const shiftData = [
  { shift: 'Day Shift', time: '07:30-16:30', count: 156, iconBg: 'bg-blue-500/15',    iconColor: 'text-blue-500',    barColor: 'bg-blue-500' },
  { shift: 'Shift 1',  time: '08:00-16:00', count: 142, iconBg: 'bg-emerald-500/15', iconColor: 'text-emerald-500', barColor: 'bg-emerald-500' },
  { shift: 'Shift 2',  time: '16:00-24:00', count: 89,  iconBg: 'bg-orange-500/15',  iconColor: 'text-orange-500',  barColor: 'bg-orange-500' },
  { shift: 'Shift 3',  time: '00:00-08:00', count: 45,  iconBg: 'bg-violet-500/15',  iconColor: 'text-violet-500',  barColor: 'bg-violet-500' },
]

const chartConfig = {
  onTime: {
    label: 'On Time',
    color: '#3b82f6',
  },
  late: {
    label: 'Late (>15m)',
    color: '#eab308',
  },
  absentLeave: {
    label: 'Absent / Leave',
    color: '#ef4444',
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
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Employees</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-blue-500/15">
              <Users className="size-5 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">478</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Present Today</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-emerald-500/15">
              <UserCheck className="size-5 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-500">432</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: '90.4%' }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">90.4% attendance rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Onsite</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-violet-500/15">
              <MapPin className="size-5 text-violet-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">398</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-violet-500" style={{ width: '92%' }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">92% of present employees</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Offsite</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-cyan-500/15">
              <MapPin className="size-5 text-cyan-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-cyan-500" style={{ width: '8%' }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">8% of present employees</p>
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
                  <div className={`flex size-12 items-center justify-center rounded-xl ${shift.iconBg}`}>
                    <Clock className={`size-6 ${shift.iconColor}`} />
                  </div>
                  <div>
                    <div className="font-semibold">{shift.shift}</div>
                    <div className="text-sm text-muted-foreground">{shift.time}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-32">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${shift.barColor}`}
                        style={{ width: `${Math.round((shift.count / totalShift) * 100)}%` }}
                      />
                    </div>
                    <p className="mt-1 text-right text-xs text-muted-foreground">
                      {Math.round((shift.count / totalShift) * 100)}%
                    </p>
                  </div>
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
            {/* Donut chart with center label */}
            <div className="relative">
              <ChartContainer config={chartConfig} className="h-[260px] w-full">
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={72}
                    outerRadius={110}
                    paddingAngle={3}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                </PieChart>
              </ChartContainer>
              {/* Center label absolutely positioned */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">{presentPct}%</span>
                <span className="text-sm text-muted-foreground">Present</span>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 space-y-2">
              {attendanceData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="size-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leave & Alerts */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Late Arrivals</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-amber-500/15">
              <Clock className="size-5 text-amber-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-500">23</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-amber-500" style={{ width: `${Math.round((23 / 478) * 100)}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">{Math.round((23 / 478) * 100)}% of total employees</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">On Leave</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-rose-500/15">
              <Calendar className="size-5 text-rose-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-rose-500">15</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-rose-500" style={{ width: `${Math.round((15 / 478) * 100)}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">3 emergency leaves</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Day Off</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-sky-500/15">
              <TrendingUp className="size-5 text-sky-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-sky-500">8</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-sky-500" style={{ width: `${Math.round((8 / 478) * 100)}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">Public & comp off</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  AlertTriangle,
  TrendingUp,
  Clock,
  Zap,
  Layers,
  Eye,
  CalendarDays,
  CalendarRange,
  CalendarClock,
  Calendar,
} from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts'

const planVsActualData = [
  { month: 'Jan', planned: 2400, actual: 2680 },
  { month: 'Feb', planned: 2200, actual: 2450 },
  { month: 'Mar', planned: 2600, actual: 2890 },
  { month: 'Apr', planned: 2400, actual: 2350 },
  { month: 'May', planned: 2800, actual: 3120 },
  { month: 'Jun', planned: 2600, actual: 2780 },
]

const multiplierData = [
  { name: '1.5x', value: 1840, color: '#3b82f6', bg: 'bg-blue-500/15', text: 'text-blue-500' },
  { name: '2.0x', value: 920,  color: '#f59e0b', bg: 'bg-amber-500/15', text: 'text-amber-500' },
  { name: '3.0x', value: 180,  color: '#ef4444', bg: 'bg-red-500/15',   text: 'text-red-500' },
]

const reasonData = [
  { name: 'Maintenance',    value: 35, color: '#3b82f6' },
  { name: 'Production Rush',value: 28, color: '#10b981' },
  { name: 'Covering Shift', value: 22, color: '#f59e0b' },
  { name: 'Emergency',      value: 10, color: '#ef4444' },
  { name: 'Other',          value: 5,  color: '#8b5cf6' },
]

const excessiveOTEmployees = [
  { id: 'EMP023', name: 'Michael Chen',   section: 'Maintenance',    hours: 42.5, weeks: 3 },
  { id: 'EMP087', name: 'Sarah Williams', section: 'Assembly A',     hours: 38.2, weeks: 2 },
  { id: 'EMP145', name: 'David Brown',    section: 'Quality Control', hours: 40.8, weeks: 4 },
  { id: 'EMP201', name: 'Lisa Martinez',  section: 'Assembly B',     hours: 37.5, weeks: 2 },
]

const highRatioEmployees = [
  { id: 'EMP112', name: 'James Wilson',  section: 'Maintenance', regular: 160, overtime: 92, ratio: '57%' },
  { id: 'EMP089', name: 'Emma Davis',    section: 'Assembly A',  regular: 160, overtime: 88, ratio: '55%' },
  { id: 'EMP167', name: 'Oliver Garcia', section: 'Production',  regular: 168, overtime: 86, ratio: '51%' },
]

const chartConfig = {
  planned: { label: 'Planned', color: '#3b82f6' },
  actual:  { label: 'Actual',  color: '#10b981' },
}

const reasonChartConfig = {
  Maintenance:     { label: 'Maintenance',     color: '#3b82f6' },
  'Production Rush': { label: 'Production Rush', color: '#10b981' },
  'Covering Shift':  { label: 'Covering Shift',  color: '#f59e0b' },
  Emergency:       { label: 'Emergency',       color: '#ef4444' },
  Other:           { label: 'Other',           color: '#8b5cf6' },
}

const DAYS    = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'))
const MONTHS  = ['January','February','March','April','May','June','July','August','September','October','November','December']
const QUARTERS = ['Q1 (Jan–Mar)', 'Q2 (Apr–Jun)', 'Q3 (Jul–Sep)', 'Q4 (Oct–Dec)']
const YEARS   = ['2022', '2023', '2024', '2025', '2026']

export default function OvertimeDashboardPage() {
  const [selectedDialog, setSelectedDialog] = useState<string | null>(null)
  const [selectedDay,     setSelectedDay]     = useState<string>('01')
  const [selectedMonth,   setSelectedMonth]   = useState<string>('January')
  const [selectedQuarter, setSelectedQuarter] = useState<string>('Q2 (Apr–Jun)')
  const [selectedYear,    setSelectedYear]    = useState<string>('2025')

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Overtime Analytics Dashboard
        </h1>
        <p className="text-muted-foreground">
          Monitor and analyze overtime patterns across your workforce
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-3">
            {/* Day */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">Day</span>
              <Select value={selectedDay} onValueChange={setSelectedDay}>
                <SelectTrigger className="w-[100px] gap-2">
                  <CalendarDays className="size-3.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((d) => (
                    <SelectItem key={d} value={d}>{d}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Month */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">Month</span>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[150px] gap-2">
                  <Calendar className="size-3.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Quarter */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">Quarter</span>
              <Select value={selectedQuarter} onValueChange={setSelectedQuarter}>
                <SelectTrigger className="w-[180px] gap-2">
                  <CalendarRange className="size-3.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {QUARTERS.map((q) => (
                    <SelectItem key={q} value={q}>{q}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Year */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">Year</span>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[110px] gap-2">
                  <CalendarClock className="size-3.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => (
                    <SelectItem key={y} value={y}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Section filter */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">Section</span>
              <Select defaultValue="all">
                <SelectTrigger className="w-[170px]">
                  <SelectValue placeholder="All Sections" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  <SelectItem value="assembly-a">Assembly A</SelectItem>
                  <SelectItem value="assembly-b">Assembly B</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="quality">Quality Control</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics — top row: Total OT, Excessive OT, High OT Ratio, OT Multipliers */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

        {/* Total OT Hours */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total OT Hours</CardTitle>
            <div className="flex size-9 items-center justify-center rounded-lg bg-blue-500/15">
              <Clock className="size-5 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,940</div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-blue-500" style={{ width: '74%' }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              <span className="text-rose-500">+12.3%</span> vs planned
            </p>
          </CardContent>
        </Card>

        {/* Excessive OT */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-sm font-medium text-muted-foreground">Excessive OT</CardTitle>
              <CardDescription className="text-xs">{'> 36 hrs/week'}</CardDescription>
            </div>
            <div className="flex size-9 items-center justify-center rounded-lg bg-rose-500/15">
              <AlertTriangle className="size-5 text-rose-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-500">{excessiveOTEmployees.length}</div>
            <p className="mt-1 text-xs text-muted-foreground">Compliance risk alert</p>
            <Dialog open={selectedDialog === 'excessive'} onOpenChange={(open) => setSelectedDialog(open ? 'excessive' : null)}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="mt-2 h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground">
                  <Eye className="size-3" /> View employees
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="size-5 text-rose-500" />
                    Excessive Overtime — Employee List
                  </DialogTitle>
                  <DialogDescription>Employees exceeding 36 hours/week</DialogDescription>
                </DialogHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Section</TableHead>
                      <TableHead className="text-right">Hours/wk</TableHead>
                      <TableHead className="text-right">Weeks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {excessiveOTEmployees.map((emp) => (
                      <TableRow key={emp.id}>
                        <TableCell className="font-mono text-xs text-muted-foreground">{emp.id}</TableCell>
                        <TableCell className="font-medium">{emp.name}</TableCell>
                        <TableCell>{emp.section}</TableCell>
                        <TableCell className="text-right font-mono font-semibold text-rose-500">{emp.hours}h</TableCell>
                        <TableCell className="text-right">{emp.weeks}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* High OT Ratio */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-sm font-medium text-muted-foreground">High OT Ratio</CardTitle>
              <CardDescription className="text-xs">{'OT > 50% of regular hrs'}</CardDescription>
            </div>
            <div className="flex size-9 items-center justify-center rounded-lg bg-amber-500/15">
              <TrendingUp className="size-5 text-amber-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-500">{highRatioEmployees.length}</div>
            <p className="mt-1 text-xs text-muted-foreground">Workload balance issue</p>
            <Dialog open={selectedDialog === 'ratio'} onOpenChange={(open) => setSelectedDialog(open ? 'ratio' : null)}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="mt-2 h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground">
                  <Eye className="size-3" /> View employees
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-amber-500" />
                    High OT Ratio — Employee List
                  </DialogTitle>
                  <DialogDescription>Overtime exceeding 50% of regular work hours</DialogDescription>
                </DialogHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Section</TableHead>
                      <TableHead className="text-right">Regular</TableHead>
                      <TableHead className="text-right">Overtime</TableHead>
                      <TableHead className="text-right">Ratio</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {highRatioEmployees.map((emp) => (
                      <TableRow key={emp.id}>
                        <TableCell className="font-mono text-xs text-muted-foreground">{emp.id}</TableCell>
                        <TableCell className="font-medium">{emp.name}</TableCell>
                        <TableCell>{emp.section}</TableCell>
                        <TableCell className="text-right">{emp.regular}h</TableCell>
                        <TableCell className="text-right">{emp.overtime}h</TableCell>
                        <TableCell className="text-right font-semibold text-amber-500">{emp.ratio}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* OT Multipliers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-sm font-medium text-muted-foreground">OT Multipliers</CardTitle>
              <CardDescription className="text-xs">By rate type</CardDescription>
            </div>
            <div className="flex size-9 items-center justify-center rounded-lg bg-violet-500/15">
              <Layers className="size-5 text-violet-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 pt-1">
              {multiplierData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`flex size-6 items-center justify-center rounded ${item.bg}`}>
                      <span className={`text-xs font-bold ${item.text}`}>{item.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${(item.value / 1840) * 100}%`, backgroundColor: item.color }}
                      />
                    </div>
                    <span className="w-14 text-right text-sm font-semibold tabular-nums">{item.value}h</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Plan vs Actual */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Zap className="size-5 text-blue-500" />
              Plan vs Actual OT
            </CardTitle>
            <CardDescription>Comparing planned budget vs actual overtime hours</CardDescription>
          </div>
          <Dialog open={selectedDialog === 'plan-actual'} onOpenChange={(open) => setSelectedDialog(open ? 'plan-actual' : null)}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Eye className="size-4" />
                View Details
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle>Plan vs Actual — Detailed Breakdown</DialogTitle>
                <DialogDescription>Monthly comparison with variance analysis</DialogDescription>
              </DialogHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead className="text-right">Planned</TableHead>
                    <TableHead className="text-right">Actual</TableHead>
                    <TableHead className="text-right">Variance</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {planVsActualData.map((item) => {
                    const variance = item.actual - item.planned
                    const variancePct = ((variance / item.planned) * 100).toFixed(1)
                    return (
                      <TableRow key={item.month}>
                        <TableCell className="font-medium">{item.month}</TableCell>
                        <TableCell className="text-right">{item.planned}h</TableCell>
                        <TableCell className="text-right">{item.actual}h</TableCell>
                        <TableCell className="text-right">
                          <span className={variance > 0 ? 'text-rose-500' : 'text-emerald-500'}>
                            {variance > 0 ? '+' : ''}{variance}h ({variancePct}%)
                          </span>
                        </TableCell>
                        <TableCell>
                          {variance > 0 ? (
                            <Badge className="bg-rose-500/15 text-rose-500 hover:bg-rose-500/25">Over</Badge>
                          ) : (
                            <Badge className="bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25">Under</Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart data={planVsActualData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="planned" name="Planned" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="actual"  name="Actual"  fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* OT Reasons */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-5 text-emerald-500" />
              Overtime Reasons
            </CardTitle>
            <CardDescription>Breakdown by category</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Eye className="size-4" />
            View Details
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-8 md:grid-cols-2">
            {/* Pie chart */}
            <div className="relative">
              <ChartContainer config={reasonChartConfig} className="h-[260px] w-full">
                <PieChart>
                  <Pie
                    data={reasonData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {reasonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                </PieChart>
              </ChartContainer>
            </div>

            {/* Legend with progress bars */}
            <div className="flex flex-col justify-center gap-3">
              {reasonData.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold tabular-nums">{item.value}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${item.value}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

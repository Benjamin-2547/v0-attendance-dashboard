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
import { Calendar, AlertTriangle, TrendingUp, DollarSign, FileText, Eye } from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'

const planVsActualData = [
  { month: 'Jan', planned: 2400, actual: 2680 },
  { month: 'Feb', planned: 2200, actual: 2450 },
  { month: 'Mar', planned: 2600, actual: 2890 },
  { month: 'Apr', planned: 2400, actual: 2350 },
  { month: 'May', planned: 2800, actual: 3120 },
  { month: 'Jun', planned: 2600, actual: 2780 },
]

const multiplierData = [
  { name: '1.5x', value: 1840, color: 'hsl(var(--chart-1))' },
  { name: '2.0x', value: 920, color: 'hsl(var(--chart-3))' },
  { name: '3.0x', value: 180, color: 'hsl(var(--chart-5))' },
]

const reasonData = [
  { name: 'Maintenance', value: 35, color: 'hsl(var(--chart-1))' },
  { name: 'Production Rush', value: 28, color: 'hsl(var(--chart-2))' },
  { name: 'Covering Shift', value: 22, color: 'hsl(var(--chart-3))' },
  { name: 'Emergency', value: 10, color: 'hsl(var(--chart-4))' },
  { name: 'Other', value: 5, color: 'hsl(var(--chart-5))' },
]

const excessiveOTEmployees = [
  { id: 'EMP023', name: 'Michael Chen', section: 'Maintenance', hours: 42.5, weeks: 3 },
  { id: 'EMP087', name: 'Sarah Williams', section: 'Assembly A', hours: 38.2, weeks: 2 },
  { id: 'EMP145', name: 'David Brown', section: 'Quality Control', hours: 40.8, weeks: 4 },
  { id: 'EMP201', name: 'Lisa Martinez', section: 'Assembly B', hours: 37.5, weeks: 2 },
]

const highRatioEmployees = [
  { id: 'EMP112', name: 'James Wilson', section: 'Maintenance', regular: 160, overtime: 92, ratio: '57%' },
  { id: 'EMP089', name: 'Emma Davis', section: 'Assembly A', regular: 160, overtime: 88, ratio: '55%' },
  { id: 'EMP167', name: 'Oliver Garcia', section: 'Production', regular: 168, overtime: 86, ratio: '51%' },
]

const chartConfig = {
  planned: {
    label: 'Planned',
    color: 'hsl(var(--chart-2))',
  },
  actual: {
    label: 'Actual',
    color: 'hsl(var(--chart-1))',
  },
}

export default function OvertimeDashboardPage() {
  const [selectedDialog, setSelectedDialog] = useState<string | null>(null)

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
          <div className="flex flex-col gap-4 lg:flex-row">
            <Select defaultValue="month">
              <SelectTrigger className="w-full lg:w-[200px]">
                <SelectValue placeholder="Time Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full lg:w-[200px]">
                <SelectValue placeholder="Select Section" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sections</SelectItem>
                <SelectItem value="assembly-a">Assembly A</SelectItem>
                <SelectItem value="assembly-b">Assembly B</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="quality">Quality Control</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Calendar className="size-4" />
              Custom Date Range
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total OT Hours</CardTitle>
            <TrendingUp className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,940</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-chart-5">+12.3%</span> vs planned
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Usage</CardTitle>
            <DollarSign className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.2%</div>
            <p className="text-xs text-muted-foreground">$284,500 / $326,000</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg OT/Employee</CardTitle>
            <TrendingUp className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6.2h</div>
            <p className="text-xs text-muted-foreground">Per week average</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-5">18</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Plan vs Actual */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Plan vs Actual OT</CardTitle>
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
                <DialogTitle>Plan vs Actual - Detailed Breakdown</DialogTitle>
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
                    const variancePercent = ((variance / item.planned) * 100).toFixed(1)
                    return (
                      <TableRow key={item.month}>
                        <TableCell className="font-medium">{item.month}</TableCell>
                        <TableCell className="text-right">{item.planned}h</TableCell>
                        <TableCell className="text-right">{item.actual}h</TableCell>
                        <TableCell className="text-right">
                          {variance > 0 ? '+' : ''}{variance}h ({variancePercent}%)
                        </TableCell>
                        <TableCell>
                          {variance > 0 ? (
                            <Badge variant="destructive">Over</Badge>
                          ) : (
                            <Badge className="bg-chart-1/20 text-chart-1">Under</Badge>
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
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={planVsActualData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Bar dataKey="planned" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* OT > 36 hours/week */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Excessive OT</CardTitle>
              <CardDescription className="text-xs">{'> 36 hours/week'}</CardDescription>
            </div>
            <Dialog open={selectedDialog === 'excessive'} onOpenChange={(open) => setSelectedDialog(open ? 'excessive' : null)}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Eye className="size-4" />
                  View
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Excessive Overtime - Employee List</DialogTitle>
                  <DialogDescription>Employees exceeding 36 hours/week</DialogDescription>
                </DialogHeader>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Section</TableHead>
                      <TableHead className="text-right">Hours</TableHead>
                      <TableHead className="text-right">Weeks</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {excessiveOTEmployees.map((emp) => (
                      <TableRow key={emp.id}>
                        <TableCell className="font-mono">{emp.id}</TableCell>
                        <TableCell className="font-medium">{emp.name}</TableCell>
                        <TableCell>{emp.section}</TableCell>
                        <TableCell className="text-right font-mono">{emp.hours}h</TableCell>
                        <TableCell className="text-right">{emp.weeks}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-4xl font-bold text-chart-5">{excessiveOTEmployees.length}</div>
              <div className="text-sm text-muted-foreground">employees</div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Compliance risk alert</p>
          </CardContent>
        </Card>

        {/* Ratio OT vs Work Hours */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">High OT Ratio</CardTitle>
              <CardDescription className="text-xs">{'OT > 50% of regular hours'}</CardDescription>
            </div>
            <Dialog open={selectedDialog === 'ratio'} onOpenChange={(open) => setSelectedDialog(open ? 'ratio' : null)}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Eye className="size-4" />
                  View
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>High OT Ratio - Employee List</DialogTitle>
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
                        <TableCell className="font-mono">{emp.id}</TableCell>
                        <TableCell className="font-medium">{emp.name}</TableCell>
                        <TableCell>{emp.section}</TableCell>
                        <TableCell className="text-right">{emp.regular}h</TableCell>
                        <TableCell className="text-right">{emp.overtime}h</TableCell>
                        <TableCell className="text-right font-semibold text-chart-5">{emp.ratio}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-4xl font-bold text-chart-3">{highRatioEmployees.length}</div>
              <div className="text-sm text-muted-foreground">incidents</div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Workload balance issue</p>
          </CardContent>
        </Card>

        {/* OT Multiplier Types */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">OT Multipliers</CardTitle>
              <CardDescription className="text-xs">By rate type</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Eye className="size-4" />
              View
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {multiplierData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold">{item.value}h</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* OT Reasons */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Overtime Reasons</CardTitle>
            <CardDescription>Breakdown by category</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Eye className="size-4" />
            View Details
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={reasonData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {reasonData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>

            <div className="flex flex-col justify-center space-y-3">
              {reasonData.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                  <div className="flex items-center gap-3">
                    <div className="size-4 rounded" style={{ backgroundColor: item.color }} />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{item.value}%</div>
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

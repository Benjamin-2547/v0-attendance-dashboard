'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Calendar, Search, LayoutGrid, ChartGantt, Download } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const employeeData = [
  {
    id: 'EMP001',
    name: 'Alice Johnson',
    section: 'Assembly A',
    timeIn: '07:28',
    timeOut: '16:35',
    status: 'normal',
    hours: 9.12,
  },
  {
    id: 'EMP002',
    name: 'Bob Smith',
    section: 'Assembly A',
    timeIn: '08:15',
    timeOut: '16:10',
    status: 'late',
    hours: 7.92,
  },
  {
    id: 'EMP003',
    name: 'Charlie Davis',
    section: 'Assembly B',
    timeIn: '07:30',
    timeOut: '19:45',
    status: 'overtime',
    hours: 12.25,
  },
  {
    id: 'EMP004',
    name: 'Diana Prince',
    section: 'Quality Control',
    timeIn: '08:00',
    timeOut: '16:05',
    status: 'normal',
    hours: 8.08,
  },
  {
    id: 'EMP005',
    name: 'Ethan Hunt',
    section: 'Maintenance',
    timeIn: '09:20',
    timeOut: '16:00',
    status: 'late',
    hours: 6.67,
  },
  {
    id: 'EMP006',
    name: 'Fiona Green',
    section: 'Assembly A',
    timeIn: '07:25',
    timeOut: '20:30',
    status: 'overtime',
    hours: 13.08,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'normal':
      return 'bg-chart-1'
    case 'late':
      return 'bg-chart-3'
    case 'overtime':
      return 'bg-chart-5'
    default:
      return 'bg-muted'
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'normal':
      return <Badge className="bg-chart-1/20 text-chart-1 hover:bg-chart-1/30">Normal</Badge>
    case 'late':
      return <Badge className="bg-chart-3/20 text-chart-3 hover:bg-chart-3/30">Late</Badge>
    case 'overtime':
      return <Badge className="bg-chart-5/20 text-chart-5 hover:bg-chart-5/30">Overtime</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export default function IndividualAttendancePage() {
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline')

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Individual Attendance Details
        </h1>
        <p className="text-muted-foreground">
          View detailed attendance records for each employee
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by Employee ID or Name..."
                className="pl-9"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full lg:w-[200px]">
                <SelectValue placeholder="Select Section" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sections</SelectItem>
                <SelectItem value="assembly-a">Assembly A</SelectItem>
                <SelectItem value="assembly-b">Assembly B</SelectItem>
                <SelectItem value="quality">Quality Control</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Calendar className="size-4" />
              Select Date
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="size-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* View Toggle */}
      <div className="flex items-center justify-between">
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as any)}>
          <TabsList>
            <TabsTrigger value="timeline" className="gap-2">
              <ChartGantt className="size-4" />
              Timeline View
            </TabsTrigger>
            <TabsTrigger value="grid" className="gap-2">
              <LayoutGrid className="size-4" />
              Data Grid
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Timeline View */}
      {viewMode === 'timeline' && (
        <Card>
          <CardHeader>
            <CardTitle>Attendance Timeline</CardTitle>
            <CardDescription>
              Visual representation of employee check-in and check-out times
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Timeline Header */}
            <div className="flex items-center gap-4 border-b border-border pb-4">
              <div className="w-48 text-sm font-medium">Employee</div>
              <div className="flex-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>06:00</span>
                  <span>09:00</span>
                  <span>12:00</span>
                  <span>15:00</span>
                  <span>18:00</span>
                  <span>21:00</span>
                </div>
                <div className="relative mt-2 h-px bg-border">
                  {[6, 9, 12, 15, 18, 21].map((hour) => (
                    <div
                      key={hour}
                      className="absolute top-0 h-2 w-px -translate-y-1/2 bg-border"
                      style={{ left: `${((hour - 6) / 15) * 100}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline Rows */}
            {employeeData.map((employee) => {
              const startHour = parseFloat(employee.timeIn.replace(':', '.'))
              const endHour = parseFloat(employee.timeOut.replace(':', '.'))
              const startPercent = ((startHour - 6) / 15) * 100
              const width = ((endHour - startHour) / 15) * 100

              return (
                <div key={employee.id} className="flex items-center gap-4">
                  <div className="w-48">
                    <div className="font-medium">{employee.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {employee.id} • {employee.section}
                    </div>
                  </div>
                  <div className="relative flex-1">
                    <div className="h-12 rounded-lg bg-muted/50">
                      <div
                        className={`absolute top-1/2 h-8 -translate-y-1/2 rounded-md ${getStatusColor(
                          employee.status
                        )} flex items-center justify-center`}
                        style={{
                          left: `${startPercent}%`,
                          width: `${width}%`,
                        }}
                      >
                        <span className="text-xs font-medium text-white">
                          {employee.timeIn} - {employee.timeOut}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-24 text-right">
                    {getStatusBadge(employee.status)}
                  </div>
                </div>
              )
            })}

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-6 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                <div className="size-3 rounded bg-chart-1" />
                <span className="text-sm text-muted-foreground">Normal</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded bg-chart-3" />
                <span className="text-sm text-muted-foreground">Late</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded bg-chart-5" />
                <span className="text-sm text-muted-foreground">Overtime</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <Card>
          <CardHeader>
            <CardTitle>Attendance Data Grid</CardTitle>
            <CardDescription>
              Detailed attendance records with exact timestamps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>Time In</TableHead>
                  <TableHead>Time Out</TableHead>
                  <TableHead className="text-right">Hours</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employeeData.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-mono">{employee.id}</TableCell>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>{employee.section}</TableCell>
                    <TableCell className="font-mono">{employee.timeIn}</TableCell>
                    <TableCell className="font-mono">{employee.timeOut}</TableCell>
                    <TableCell className="text-right font-mono">
                      {employee.hours.toFixed(2)}
                    </TableCell>
                    <TableCell>{getStatusBadge(employee.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

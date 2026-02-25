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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Calendar,
  Search,
  LayoutGrid,
  ChartGantt,
  Download,
  Clock,
  Sun,
  Sunset,
  Moon,
  CloudMoon,
  LogIn,
  LogOut,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// ─── Types ────────────────────────────────────────────────────────────────────

type ShiftType = 'Day Shift' | 'Shift 1' | 'Shift 2' | 'Shift 3'

interface Employee {
  id: string
  name: string
  section: string
  shift: ShiftType
  scheduledIn: number   // decimal hours e.g. 7.5 = 07:30
  scheduledOut: number  // decimal hours e.g. 16.0 = 16:00
  actualIn: number
  actualOut: number
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const employeeData: Employee[] = [
  { id: 'EMP001', name: 'Alice Johnson',  section: 'Assembly A',     shift: 'Day Shift', scheduledIn: 7.5,  scheduledOut: 16.0, actualIn: 7.467, actualOut: 16.583 },
  { id: 'EMP002', name: 'Bob Smith',      section: 'Assembly A',     shift: 'Day Shift', scheduledIn: 7.5,  scheduledOut: 16.0, actualIn: 8.25,  actualOut: 16.167 },
  { id: 'EMP003', name: 'Charlie Davis',  section: 'Assembly B',     shift: 'Shift 1',   scheduledIn: 8.0,  scheduledOut: 16.0, actualIn: 8.0,   actualOut: 19.75  },
  { id: 'EMP004', name: 'Diana Prince',   section: 'Quality Control',shift: 'Shift 1',   scheduledIn: 8.0,  scheduledOut: 16.0, actualIn: 8.0,   actualOut: 16.083 },
  { id: 'EMP005', name: 'Ethan Hunt',     section: 'Maintenance',    shift: 'Shift 2',   scheduledIn: 16.0, scheduledOut: 24.0, actualIn: 17.0,  actualOut: 23.5   },
  { id: 'EMP006', name: 'Fiona Green',    section: 'Assembly A',     shift: 'Day Shift', scheduledIn: 7.5,  scheduledOut: 16.0, actualIn: 7.417, actualOut: 20.5   },
  { id: 'EMP007', name: 'George Miller',  section: 'Assembly B',     shift: 'Shift 3',   scheduledIn: 0.0,  scheduledOut: 8.0,  actualIn: 0.0,   actualOut: 8.5    },
  { id: 'EMP008', name: 'Hannah Lee',     section: 'Quality Control',shift: 'Shift 2',   scheduledIn: 16.0, scheduledOut: 24.0, actualIn: 16.0,  actualOut: 24.0   },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const AXIS_START = 0    // 00:00
const AXIS_END   = 24   // 24:00
const AXIS_SPAN  = AXIS_END - AXIS_START
const LATE_GRACE = 5 / 60  // 5-minute grace period

function toPercent(h: number) {
  return ((h - AXIS_START) / AXIS_SPAN) * 100
}

function toHHMM(decimal: number) {
  const h = Math.floor(decimal)
  const m = Math.round((decimal - h) * 60)
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function isLate(emp: Employee) {
  return emp.actualIn > emp.scheduledIn + LATE_GRACE
}

function isOT(emp: Employee) {
  return emp.actualOut > emp.scheduledOut + LATE_GRACE
}

const shiftIcon: Record<ShiftType, React.ReactNode> = {
  'Day Shift': <Sun  className="size-3.5 text-amber-400" />,
  'Shift 1':   <Sunset className="size-3.5 text-orange-400" />,
  'Shift 2':   <Moon className="size-3.5 text-violet-400" />,
  'Shift 3':   <CloudMoon className="size-3.5 text-indigo-400" />,
}

const shiftColor: Record<ShiftType, string> = {
  'Day Shift': 'text-amber-500',
  'Shift 1':   'text-orange-500',
  'Shift 2':   'text-violet-500',
  'Shift 3':   'text-indigo-500',
}

const AXIS_HOURS = [0, 3, 6, 9, 12, 15, 18, 21, 24]

// ─── Timeline Bar ─────────────────────────────────────────────────────────────

function TimelineBar({ emp }: { emp: Employee }) {
  const late = isLate(emp)
  const ot   = isOT(emp)

  // Red segment: scheduledIn → actualIn  (only if late)
  const redStart  = toPercent(emp.scheduledIn)
  const redWidth  = late ? toPercent(emp.actualIn) - redStart : 0

  // Blue segment: actualIn → min(actualOut, scheduledOut)
  const blueStart = toPercent(emp.actualIn)
  const blueEnd   = toPercent(Math.min(emp.actualOut, emp.scheduledOut))
  const blueWidth = Math.max(0, blueEnd - blueStart)

  // Yellow segment: scheduledOut → actualOut  (only if OT)
  const yellowStart = toPercent(emp.scheduledOut)
  const yellowWidth = ot ? toPercent(emp.actualOut) - yellowStart : 0

  return (
    <div className="relative h-9 w-full overflow-hidden rounded-md bg-muted/40">
      {/* Red — late gap */}
      {late && (
        <div
          className="absolute top-0 h-full rounded-l-md bg-red-500"
          style={{ left: `${redStart}%`, width: `${redWidth}%` }}
        />
      )}

      {/* Blue — normal work time */}
      <div
        className="absolute top-0 h-full bg-blue-500"
        style={{
          left: `${blueStart}%`,
          width: `${blueWidth}%`,
          borderRadius: late ? '0' : '6px 0 0 6px',
        }}
      />

      {/* Yellow — overtime */}
      {ot && (
        <div
          className="absolute top-0 h-full rounded-r-md bg-amber-400"
          style={{ left: `${yellowStart}%`, width: `${yellowWidth}%` }}
        />
      )}

      {/* Time label centered in blue zone */}
      {blueWidth > 8 && (
        <span
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-[11px] font-semibold text-white drop-shadow"
          style={{ left: `${blueStart + blueWidth / 2}%`, transform: 'translate(-50%, -50%)' }}
        >
          {toHHMM(emp.actualIn)} – {toHHMM(emp.actualOut)}
        </span>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function IndividualAttendancePage() {
  const [viewMode, setViewMode] = useState<'timeline' | 'grid'>('timeline')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-balance text-3xl font-bold tracking-tight">
          Individual Attendance Details
        </h1>
        <p className="text-muted-foreground">
          Visual and tabular attendance records per employee
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search by Employee ID or Name..." className="pl-9" />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-full lg:w-[200px]">
                <SelectValue placeholder="Section" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sections</SelectItem>
                <SelectItem value="assembly-a">Assembly A</SelectItem>
                <SelectItem value="assembly-b">Assembly B</SelectItem>
                <SelectItem value="quality">Quality Control</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="w-full lg:w-[180px]">
                <SelectValue placeholder="Shift" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Shifts</SelectItem>
                <SelectItem value="day">Day Shift</SelectItem>
                <SelectItem value="shift1">Shift 1</SelectItem>
                <SelectItem value="shift2">Shift 2</SelectItem>
                <SelectItem value="shift3">Shift 3</SelectItem>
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
      <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'timeline' | 'grid')}>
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

        {/* ── Timeline ── */}
        <TabsContent value="timeline" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Timeline</CardTitle>
              <CardDescription>24-hour view · red = late check-in · blue = work time · yellow = overtime</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Axis header */}
              <div className="mb-2 flex items-end">
                {/* Employee label column */}
                <div className="w-52 shrink-0" />
                {/* Axis */}
                <div className="relative flex-1">
                  <div className="flex justify-between">
                    {AXIS_HOURS.map((h) => (
                      <span key={h} className="text-[11px] text-muted-foreground">
                        {String(h).padStart(2, '0')}:00
                      </span>
                    ))}
                  </div>
                  <div className="mt-1 flex justify-between">
                    {AXIS_HOURS.map((h) => (
                      <div key={h} className="h-2 w-px bg-border" />
                    ))}
                  </div>
                  <div className="mt-0 h-px w-full bg-border" />
                </div>
                {/* Status columns */}
                <div className="ml-3 flex w-40 shrink-0 justify-around text-[11px] font-semibold text-muted-foreground">
                  <span className="flex items-center gap-1"><LogIn className="size-3" />Check In</span>
                  <span className="flex items-center gap-1"><LogOut className="size-3" />Check Out</span>
                </div>
              </div>

              {/* Rows */}
              <div className="space-y-3 pt-2">
                {employeeData.map((emp) => (
                  <div key={emp.id} className="flex items-center gap-0">
                    {/* Employee info */}
                    <div className="w-52 shrink-0 pr-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold leading-tight">{emp.name}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="font-mono">{emp.id}</span>
                        <span>·</span>
                        <span>{emp.section}</span>
                      </div>
                      <div className={`mt-0.5 flex items-center gap-1 text-xs font-medium ${shiftColor[emp.shift]}`}>
                        {shiftIcon[emp.shift]}
                        {emp.shift}
                      </div>
                    </div>

                    {/* Bar */}
                    <div className="flex-1">
                      <TimelineBar emp={emp} />
                    </div>

                    {/* Status badges */}
                    <div className="ml-3 flex w-40 shrink-0 justify-around">
                      {/* Check-in status */}
                      {isLate(emp) ? (
                        <Badge className="border-0 bg-red-500/15 text-red-500 hover:bg-red-500/20">
                          Late
                        </Badge>
                      ) : (
                        <Badge className="border-0 bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/20">
                          Normal
                        </Badge>
                      )}
                      {/* Check-out status */}
                      {isOT(emp) ? (
                        <Badge className="border-0 bg-amber-500/15 text-amber-500 hover:bg-amber-500/20">
                          OT
                        </Badge>
                      ) : (
                        <Badge className="border-0 bg-sky-500/15 text-sky-500 hover:bg-sky-500/20">
                          Normal
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-5 rounded-sm bg-red-500" />
                  <span className="text-xs text-muted-foreground">Late check-in</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-5 rounded-sm bg-blue-500" />
                  <span className="text-xs text-muted-foreground">Work time</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-5 rounded-sm bg-amber-400" />
                  <span className="text-xs text-muted-foreground">Overtime</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Data Grid ── */}
        <TabsContent value="grid" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Data Grid</CardTitle>
              <CardDescription>Detailed records with check-in / check-out statuses</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" />
                        Shift
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="flex items-center gap-1">
                        <LogIn className="size-3.5" />
                        Time In
                      </span>
                    </TableHead>
                    <TableHead>
                      <span className="flex items-center gap-1">
                        <LogOut className="size-3.5" />
                        Time Out
                      </span>
                    </TableHead>
                    <TableHead>Status Time In</TableHead>
                    <TableHead>Status Time Out</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employeeData.map((emp) => (
                    <TableRow key={emp.id}>
                      <TableCell>
                        <div className="font-medium">{emp.name}</div>
                        <div className="font-mono text-xs text-muted-foreground">{emp.id}</div>
                      </TableCell>
                      <TableCell className="text-sm">{emp.section}</TableCell>
                      <TableCell>
                        <span className={`flex items-center gap-1.5 text-sm font-medium ${shiftColor[emp.shift]}`}>
                          {shiftIcon[emp.shift]}
                          {emp.shift}
                        </span>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{toHHMM(emp.actualIn)}</TableCell>
                      <TableCell className="font-mono text-sm">{toHHMM(emp.actualOut)}</TableCell>
                      <TableCell>
                        {isLate(emp) ? (
                          <Badge className="border-0 bg-red-500/15 text-red-500 hover:bg-red-500/20">
                            Late
                          </Badge>
                        ) : (
                          <Badge className="border-0 bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/20">
                            Normal
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {isOT(emp) ? (
                          <Badge className="border-0 bg-amber-500/15 text-amber-500 hover:bg-amber-500/20">
                            OT
                          </Badge>
                        ) : (
                          <Badge className="border-0 bg-sky-500/15 text-sky-500 hover:bg-sky-500/20">
                            Normal
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

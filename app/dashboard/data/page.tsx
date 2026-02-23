'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Upload, FileSpreadsheet, CheckCircle2, XCircle, Clock, Download, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const uploadHistory = [
  {
    id: 1,
    filename: 'Manpower_January_2024.xlsx',
    uploadedBy: 'John Doe',
    timestamp: '2024-01-15 14:32:00',
    status: 'success',
    records: 478,
  },
  {
    id: 2,
    filename: 'Manpower_February_2024.xlsx',
    uploadedBy: 'Jane Smith',
    timestamp: '2024-02-15 09:15:00',
    status: 'success',
    records: 482,
  },
  {
    id: 3,
    filename: 'Manpower_March_2024.xlsx',
    uploadedBy: 'John Doe',
    timestamp: '2024-03-15 16:45:00',
    status: 'success',
    records: 490,
  },
  {
    id: 4,
    filename: 'Manpower_April_2024.xlsx',
    uploadedBy: 'Mike Johnson',
    timestamp: '2024-04-15 11:20:00',
    status: 'failed',
    records: 0,
    error: 'Invalid format in column E',
  },
  {
    id: 5,
    filename: 'Manpower_May_2024.xlsx',
    uploadedBy: 'John Doe',
    timestamp: '2024-05-15 10:05:00',
    status: 'success',
    records: 495,
  },
  {
    id: 6,
    filename: 'Manpower_June_2024.xlsx',
    uploadedBy: 'Sarah Williams',
    timestamp: '2024-06-15 13:50:00',
    status: 'processing',
    records: 0,
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'success':
      return <CheckCircle2 className="size-5 text-chart-1" />
    case 'failed':
      return <XCircle className="size-5 text-chart-5" />
    case 'processing':
      return <Clock className="size-5 text-chart-3" />
    default:
      return null
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'success':
      return <Badge className="bg-chart-1/20 text-chart-1 hover:bg-chart-1/30">Success</Badge>
    case 'failed':
      return <Badge className="bg-chart-5/20 text-chart-5 hover:bg-chart-5/30">Failed</Badge>
    case 'processing':
      return <Badge className="bg-chart-3/20 text-chart-3 hover:bg-chart-3/30">Processing</Badge>
    default:
      return <Badge variant="secondary">Unknown</Badge>
  }
}

export default function DataManagementPage() {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Handle file upload logic here
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance">
          Data Management
        </h1>
        <p className="text-muted-foreground">
          Upload and manage monthly manpower data files
        </p>
      </div>

      {/* Admin Notice */}
      <Card className="border-primary/50 bg-primary/5">
        <CardContent className="flex items-start gap-3 pt-6">
          <div className="mt-0.5 rounded-full bg-primary p-1">
            <FileSpreadsheet className="size-4 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Admin & HR Only</h3>
            <p className="text-sm text-muted-foreground">
              This section is restricted to administrators and HR personnel. Upload monthly manpower
              Excel files to update the system database.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Upload Zone */}
      <Card>
        <CardHeader>
          <CardTitle>Upload Monthly Manpower Data</CardTitle>
          <CardDescription>
            Drag and drop your Excel file or click to browse. Only .xlsx and .xls formats are accepted.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className={cn(
              'relative flex min-h-[280px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/5 px-6 py-10 text-center transition-colors',
              isDragging && 'border-primary bg-primary/5'
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10">
              <Upload className="size-8 text-primary" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Drop your file here</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              or click to browse from your computer
            </p>
            <Button className="mt-6" size="lg">
              <Upload className="mr-2 size-4" />
              Select File
            </Button>
            <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-chart-1" />
                <span>Maximum file size: 10MB</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-chart-1" />
                <span>Supported: .xlsx, .xls</span>
              </div>
            </div>
          </div>

          {/* Upload Guidelines */}
          <div className="mt-6 rounded-lg border border-border bg-card p-4">
            <h4 className="mb-3 font-semibold">File Requirements:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 size-1.5 rounded-full bg-primary" />
                <span>Include columns: Employee ID, Name, Section, Position, Shift, Status</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 size-1.5 rounded-full bg-primary" />
                <span>Ensure Employee IDs are unique and properly formatted</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 size-1.5 rounded-full bg-primary" />
                <span>Date format should be YYYY-MM-DD</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 size-1.5 rounded-full bg-primary" />
                <span>Remove any header rows or formatting before uploading</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Upload History */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Upload History</CardTitle>
            <CardDescription>Recent data uploads and their processing status</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-2 size-4" />
            Export Log
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Filename</TableHead>
                <TableHead>Uploaded By</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead className="text-center">Records</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {uploadHistory.map((upload) => (
                <TableRow key={upload.id}>
                  <TableCell>{getStatusIcon(upload.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="size-4 text-muted-foreground" />
                      <span className="font-medium">{upload.filename}</span>
                    </div>
                    {upload.error && (
                      <p className="mt-1 text-xs text-chart-5">{upload.error}</p>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{upload.uploadedBy}</TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">
                    {upload.timestamp}
                  </TableCell>
                  <TableCell className="text-center font-semibold">
                    {upload.records > 0 ? upload.records : '-'}
                  </TableCell>
                  <TableCell>{getStatusBadge(upload.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {upload.status === 'success' && (
                        <Button variant="ghost" size="icon" className="size-8">
                          <Download className="size-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Stats Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uploadHistory.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-1">
              {Math.round(
                (uploadHistory.filter((u) => u.status === 'success').length /
                  uploadHistory.length) *
                  100
              )}
              %
            </div>
            <p className="text-xs text-muted-foreground">
              {uploadHistory.filter((u) => u.status === 'success').length} successful
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Last Upload</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2 days ago</div>
            <p className="text-xs text-muted-foreground">{uploadHistory[0]?.filename}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

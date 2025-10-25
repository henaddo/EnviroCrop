"use client"

import React from "react"
import { Calendar as CalendarIcon, Download, Printer, Wifi, WifiOff } from "lucide-react"
import { addDays, format } from "date-fns"
import type { DateRange } from "react-day-picker"

import { useAppContext } from "@/context/AppContext"
import { exportToCsv, getFormattedTimestamp } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const ConnectionStatusIndicator = () => {
  const { connectionStatus } = useAppContext()

  const statusConfig = {
    disconnected: {
      Icon: WifiOff,
      color: "text-muted-foreground",
      label: "Disconnected",
    },
    connecting: {
      Icon: Wifi,
      color: "text-yellow-500 animate-pulse",
      label: "Connecting",
    },
    connected: { Icon: Wifi, color: "text-green-500", label: "Connected" },
    error: { Icon: WifiOff, color: "text-destructive", label: "Error" },
  }

  const { Icon, color, label } = statusConfig[connectionStatus]

  return (
    <div className="flex items-center gap-2">
      <Icon className={cn("h-4 w-4", color)} />
      <span className={cn("text-sm font-medium hidden md:inline", color)}>{label}</span>
    </div>
  )
}

const DateRangePicker = () => {
  const { dateRange, setDateRange } = useAppContext()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-[240px] justify-start text-left font-normal",
            !dateRange && "text-muted-foreground"
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {dateRange?.from ? (
            dateRange.to ? (
              <>
                {format(dateRange.from, "LLL dd, y")} -{" "}
                {format(dateRange.to, "LLL dd, y")}
              </>
            ) : (
              format(dateRange.from, "LLL dd, y")
            )
          ) : (
            <span>Pick a date range</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar
          initialFocus
          mode="range"
          defaultMonth={dateRange?.from}
          selected={dateRange}
          onSelect={setDateRange}
          numberOfMonths={2}
        />
      </PopoverContent>
    </Popover>
  )
}

export default function DashboardHeader() {
  const {
    firebaseProjectId,
    setFirebaseProjectId,
    connectToFirebase,
    connectionStatus,
    filteredData,
  } = useAppContext()
  const { toast } = useToast();

  const handleExport = () => {
    if (!filteredData || filteredData.length === 0) {
        toast({
            title: "Export Failed",
            description: "No data available to export.",
            variant: "destructive",
        })
        return;
    }
    const filename = `sensor_data_${getFormattedTimestamp()}.csv`
    exportToCsv(filteredData, filename)
    toast({
        title: "Export Successful",
        description: `Data exported to ${filename}`,
    })
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="no-print sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6">
      <Logo />
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="relative ml-auto flex-1 md:grow-0">
          <Input
            type="text"
            placeholder="Firebase Project ID"
            className="w-full md:w-[200px] lg:w-[300px] bg-background"
            value={firebaseProjectId}
            onChange={(e) => setFirebaseProjectId(e.target.value)}
            disabled={connectionStatus === 'connected' || connectionStatus === 'connecting'}
          />
        </div>
        <Button
          onClick={connectToFirebase}
          disabled={connectionStatus === 'connected' || connectionStatus === 'connecting'}
        >
          Connect
        </Button>
        <ConnectionStatusIndicator />
        <div className="hidden lg:flex items-center gap-2">
            <DateRangePicker />
            <Button variant="outline" size="icon" onClick={handleExport} aria-label="Export Data">
                <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handlePrint} aria-label="Print Data">
                <Printer className="h-4 w-4" />
            </Button>
        </div>
      </div>
       <div className="flex lg:hidden items-center gap-2">
         <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" size="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2">
                <div className="flex flex-col gap-2">
                    <DateRangePicker />
                    <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4"/> Export</Button>
                    <Button variant="outline" onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/> Print</Button>
                </div>
            </PopoverContent>
         </Popover>
       </div>
    </header>
  )
}


"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Calendar as CalendarIcon, Download, Printer, Wifi, WifiOff, LogOut, User, Settings, Moon, Sun, Bell } from "lucide-react"
import { format } from "date-fns"
import type { DateRange } from "react-day-picker"

import { useAppContext } from "@/context/AppContext"
import { exportToCsv, getFormattedTimestamp } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import { getAuth, signOut } from "firebase/auth"
import { useUser } from "@/firebase"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ModeToggle } from "../mode-toggle"
import { Logo } from "../logo"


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

const CurrentDateTime = () => {
  const [dateTime, setDateTime] = useState<Date | null>(null);

  useEffect(() => {
    setDateTime(new Date());
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!dateTime) {
    return null;
  }

  return (
    <div className="hidden items-center gap-2 text-sm font-medium text-muted-foreground lg:flex">
      <span>{format(dateTime, "PPP")}</span>
      <span className="font-bold">{format(dateTime, "pp")}</span>
    </div>
  );
};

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

const UserProfileButton = () => {
    const { user } = useUser();
    const { toast } = useToast();

    const handleSignOut = async () => {
        const auth = getAuth();
        try {
            await signOut(auth);
            toast({
                title: "Signed Out",
                description: "You have been successfully signed out.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to sign out.",
                variant: "destructive",
            });
        }
    };

    const getInitials = (name: string | null | undefined) => {
        if (!name) return 'U';
        const names = name.split(' ');
        if (names.length > 1) {
            return names[0].charAt(0) + names[names.length - 1].charAt(0);
        }
        return name.charAt(0);
    }

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
            <Avatar>
                {user?.photoURL ? (
                    <AvatarImage src={user.photoURL} alt={user.displayName || 'User'} />
                ) : (
                  <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
                )}
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{user?.displayName || 'My Account'}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" />
              Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
};

const TemperatureAlert = () => {
  const { filteredData } = useAppContext();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isHighTemp, setIsHighTemp] = useState(false);

  useEffect(() => {
    const latestData = filteredData.length > 0 ? filteredData[0] : undefined;
    if (latestData && latestData.temperature > 30) {
      if (!isHighTemp) {
        setIsHighTemp(true);
        audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
      }
    } else {
      if (isHighTemp) {
        setIsHighTemp(false);
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
      }
    }
  }, [filteredData, isHighTemp]);
  
  return (
    <>
      <audio ref={audioRef} src="https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg" loop />
      {isHighTemp && (
        <div className="flex items-center gap-2 text-destructive animate-pulse">
            <Bell className="h-5 w-5" />
            <span className="hidden font-semibold md:inline">High Temp!</span>
        </div>
      )}
    </>
  );
};


export default function DashboardHeader() {
  const {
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
      <div className="flex items-center gap-2">
        <Logo />
        <span className="hidden text-xl font-bold text-primary sm:inline-block">EnviroCrop Analyzer</span>
      </div>
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto flex items-center gap-4">
            <CurrentDateTime />
            <TemperatureAlert />
            <ConnectionStatusIndicator />
        </div>
        <div className="hidden lg:flex items-center gap-2">
            <DateRangePicker />
            <Button variant="outline" size="icon" onClick={handleExport} aria-label="Export Data">
                <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handlePrint} aria-label="Print Data">
                <Printer className="h-4 w-4" />
            </Button>
            <ModeToggle />
            <UserProfileButton />
        </div>
      </div>
       <div className="flex lg:hidden items-center gap-2 ml-auto">
         <ModeToggle />
         <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" size="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-2" align="end">
                <div className="flex flex-col gap-2">
                    <DateRangePicker />
                    <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4"/> Export</Button>
                    <Button variant="outline" onClick={handlePrint}><Printer className="mr-2 h-4 w-4"/> Print</Button>
                    <div className="border-t my-2"></div>
                    <UserProfileButton />
                </div>
            </PopoverContent>
         </Popover>
       </div>
    </header>
  )
}

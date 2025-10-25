
"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import type { DateRange } from 'react-day-picker';
import { SensorData, ConnectionStatus } from '@/lib/types';
import { useToast } from "@/hooks/use-toast"

interface AppContextType {
  sensorData: SensorData[] | null;
  filteredData: SensorData[] | null;
  connectionStatus: ConnectionStatus;
  dateRange: DateRange | undefined;
  setDateRange: (range: DateRange | undefined) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [sensorData, setSensorData] = useState<SensorData[] | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => {
    setConnectionStatus('connecting');

    const fetchData = async () => {
      const url = `https://envirocrop-analyzer-default-rtdb.firebaseio.com/sensor_data.json`;
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        
        if (data) {
          const dataArray: SensorData[] = Object.keys(data)
            .map(key => ({
              id: key,
              ...data[key],
            }))
            .sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());
          
          setSensorData(dataArray);
          if (connectionStatus !== 'connected') {
            setConnectionStatus('connected');
          }
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
        if (connectionStatus !== 'error') {
            setConnectionStatus('error');
            toast({
                title: "Connection Failed",
                description: "Could not fetch data. Check the Firebase URL and database rules.",
                variant: "destructive",
            })
        }
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, []); // Removed dependencies to avoid re-triggering on status change

  const filteredData = useMemo(() => {
    if (!sensorData) return null;
    if (!dateRange || (!dateRange.from && !dateRange.to)) {
      return sensorData;
    }
    return sensorData.filter(item => {
      const itemDate = new Date(item.datetime);
      if (dateRange.from && itemDate < dateRange.from) return false;
      if (dateRange.to) {
        // Include the full day of the 'to' date
        const toDate = new Date(dateRange.to);
        toDate.setHours(23, 59, 59, 999);
        if (itemDate > toDate) return false;
      }
      return true;
    });
  }, [sensorData, dateRange]);

  const value = {
    sensorData,
    filteredData,
    connectionStatus,
    dateRange,
    setDateRange,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

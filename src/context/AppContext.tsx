
"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode, useCallback } from 'react';
import type { DateRange } from 'react-day-picker';
import { SensorData, ConnectionStatus } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface AppContextType {
  sensorData: SensorData[];
  filteredData: SensorData[];
  connectionStatus: ConnectionStatus;
  dateRange: DateRange | undefined;
  setDateRange: (range: DateRange | undefined) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('connecting');
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const { toast } = useToast();

  const fetchData = useCallback(async () => {
    // Only show initial connecting state, not for subsequent polls
    if (connectionStatus === 'connecting') {
       // stays connecting
    } else if (connectionStatus === 'error') {
      setConnectionStatus('connecting'); // re-attempt connection
    }

    try {
      const response = await fetch('https://envirocrop-analyzer-default-rtdb.firebaseio.com/sensor_data.json');
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      const data = await response.json();

      if (data) {
        const transformedData: SensorData[] = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());
        setSensorData(transformedData);
        setConnectionStatus('connected');
      } else {
        setSensorData([]);
        setConnectionStatus('connected'); // Connected, but no data
      }
    } catch (error) {
      console.error("Failed to fetch sensor data:", error);
      setConnectionStatus('error');
      toast({
        title: "Connection Error",
        description: "Could not fetch data from Firebase. Please check the URL and your connection.",
        variant: "destructive",
      });
    }
  }, [toast, connectionStatus]);

  useEffect(() => {
    fetchData(); // Initial fetch
    const intervalId = setInterval(fetchData, 5000); // Poll every 5 seconds

    return () => clearInterval(intervalId); // Cleanup interval on component unmount
  }, [fetchData]);

  const filteredData = useMemo(() => {
    if (!dateRange || (!dateRange.from && !dateRange.to)) {
      return sensorData;
    }
    return sensorData.filter(item => {
      const itemDate = new Date(item.datetime);
      if (dateRange.from && itemDate < dateRange.from) return false;
      if (dateRange.to) {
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

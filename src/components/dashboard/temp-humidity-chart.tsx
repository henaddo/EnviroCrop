"use client";

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAppContext } from "@/context/AppContext";
import { ChartTooltipContent } from '@/components/ui/chart';
import { Skeleton } from '../ui/skeleton';


export default function TempHumidityChart() {
  const { filteredData } = useAppContext();
  
  const chartData = filteredData
    ? filteredData
        .slice(0, 100)
        .reverse()
        .map(d => ({
          datetime: new Date(d.datetime).toLocaleTimeString(),
          temperature: d.temperature,
          humidity: d.humidity,
        }))
    : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Temperature & Humidity</CardTitle>
        <CardDescription>Last 100 readings of temperature and humidity.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
        {filteredData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="datetime" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis
                yAxisId="left"
                orientation="left"
                stroke="hsl(var(--chart-1))"
                tickFormatter={(value) => `${value}°C`}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="hsl(var(--chart-2))"
                tickFormatter={(value) => `${value}%`}
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<ChartTooltipContent indicator="dot" />} />
              <Legend verticalAlign="top" height={36} />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="temperature"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={false}
                name="Temperature"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="humidity"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={false}
                name="Humidity"
              />
            </LineChart>
          </ResponsiveContainer>
          ) : (
            <Skeleton className="h-full w-full" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

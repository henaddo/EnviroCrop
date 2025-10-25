
"use client";

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAppContext } from "@/context/AppContext";
import { ChartTooltipContent, ChartContainer, type ChartConfig } from '@/components/ui/chart';
import { Skeleton } from '../ui/skeleton';

const chartConfig = {
  temperature: {
    label: "Temperature",
    color: "hsl(var(--chart-1))",
  },
  humidity: {
    label: "Humidity",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function TempHumidityChart() {
  const { filteredData, connectionStatus } = useAppContext();
  const isLoading = connectionStatus === 'connecting' && filteredData.length === 0;
  
  const chartData = filteredData
    .slice(0, 100)
    .reverse()
    .map(d => ({
      datetime: new Date(d.datetime).toLocaleTimeString(),
      temperature: d.temperature,
      humidity: d.humidity,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Temperature & Humidity</CardTitle>
        <CardDescription>Last 100 readings of temperature and humidity.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
        {isLoading ? (
            <Skeleton className="h-full w-full" />
          ) : (
          <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="datetime" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  stroke="var(--color-temperature)"
                  tickFormatter={(value) => `${value}°C`}
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="var(--color-humidity)"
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
                  stroke="var(--color-temperature)"
                  strokeWidth={2}
                  dot={false}
                  name="Temperature"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="humidity"
                  stroke="var(--color-humidity)"
                  strokeWidth={2}
                  dot={false}
                  name="Humidity"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

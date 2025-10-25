
"use client";

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAppContext } from "@/context/AppContext";
import { ChartTooltipContent, ChartContainer, type ChartConfig } from '@/components/ui/chart';
import { Skeleton } from '../ui/skeleton';

const chartConfig = {
  soil_moisture_percent: {
    label: "Soil Moisture",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export default function SoilMoistureChart() {
  const { filteredData, connectionStatus } = useAppContext();
  const isLoading = connectionStatus === 'connecting' && filteredData.length === 0;

  const chartData = filteredData
    .slice(0, 100)
    .reverse()
    .map(d => ({
      datetime: new Date(d.datetime).toLocaleTimeString(),
      soil_moisture_percent: d.soil_moisture_percent,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Soil Moisture</CardTitle>
        <CardDescription>Last 100 readings of soil moisture percentage.</CardDescription>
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
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={true}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Line
                  type="monotone"
                  dataKey="soil_moisture_percent"
                  stroke="var(--color-soil_moisture_percent)"
                  strokeWidth={2}
                  dot={false}
                  name="Soil Moisture"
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

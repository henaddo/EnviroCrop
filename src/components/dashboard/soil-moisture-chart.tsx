"use client";

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAppContext } from "@/context/AppContext";
import { ChartTooltipContent } from '@/components/ui/chart';
import { Skeleton } from '../ui/skeleton';

export default function SoilMoistureChart() {
  const { filteredData } = useAppContext();

  const chartData = filteredData
    ? filteredData
        .slice(0, 100)
        .reverse()
        .map(d => ({
          datetime: new Date(d.datetime).toLocaleTimeString(),
          soil_moisture_percent: d.soil_moisture_percent,
        }))
    : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Soil Moisture</CardTitle>
        <CardDescription>Last 100 readings of soil moisture percentage.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
        {filteredData ? (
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
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={false}
                name="Soil Moisture"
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

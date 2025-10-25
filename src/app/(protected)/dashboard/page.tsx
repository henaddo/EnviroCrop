
"use client";

import { AppProvider, useAppContext } from '@/context/AppContext';
import DashboardHeader from '@/components/dashboard/header';
import StatCard from '@/components/dashboard/stat-card';
import SoilMoistureChart from '@/components/dashboard/soil-moisture-chart';
import TempHumidityChart from '@/components/dashboard/temp-humidity-chart';
import DataTable from '@/components/dashboard/data-table';
import { Leaf, Thermometer, Droplets, Database } from 'lucide-react';
import AIChat from '@/components/dashboard/ai-chat';

const DashboardContent = () => {
  const { filteredData, connectionStatus } = useAppContext();
  const latestData = filteredData.length > 0 ? filteredData[0] : undefined;
  const isLoading = connectionStatus === 'connecting' && filteredData.length === 0;

  const statCards = [
    {
      title: 'Temperature',
      value: latestData?.temperature,
      unit: '°C',
      Icon: Thermometer,
      description: 'Latest reading',
      threshold: { normal: 30, field: 'temperature' },
    },
    {
      title: 'Humidity',
      value: latestData?.humidity,
      unit: '%',
      Icon: Droplets,
      description: 'Latest reading',
      threshold: { normal: 80, field: 'humidity' },
    },
    {
      title: 'Soil Moisture',
      value: latestData?.soil_moisture_percent,
      unit: '%',
      Icon: Leaf,
      description: 'Latest reading',
      threshold: { normal: 20, field: 'soil_moisture_percent', type: 'low' },
    },
    {
      title: 'Soil Moisture (Raw)',
      value: latestData?.soil_moisture_raw,
      unit: '',
      Icon: Database,
      description: 'Latest reading',
    },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <DashboardHeader />
      <main id="printable-area" className="flex flex-1 flex-col gap-4 p-4 sm:p-6 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {statCards.map((card, index) => (
            <StatCard
              key={index}
              title={card.title}
              value={card.value}
              unit={card.unit}
              Icon={card.Icon}
              description={card.description}
              threshold={card.threshold}
              isLoading={isLoading}
            />
          ))}
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <SoilMoistureChart />
          <TempHumidityChart />
        </div>
        <DataTable />
      </main>
      <AIChat sensorData={filteredData} />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}

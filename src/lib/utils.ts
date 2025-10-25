import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { SensorData } from '@/lib/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function exportToCsv(data: SensorData[] | null, filename: string) {
  if (!data || data.length === 0) {
    return;
  }

  const headers: (keyof Omit<SensorData, 'id'>)[] = ['datetime', 'temperature', 'humidity', 'soil_moisture_percent', 'soil_moisture_raw'];
  
  const csvContent = [
    headers.join(','),
    ...data.map(item => 
      headers.map(header => item[header]).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement("a");
  
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getFormattedTimestamp() {
  const date = new Date();
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');
  return `${year}${month}${day}_${hours}${minutes}${seconds}`;
}

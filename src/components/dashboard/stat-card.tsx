
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value?: number;
  unit: string;
  Icon: ElementType;
  description: string;
  threshold?: {
    normal: number;
    field: string;
    type?: 'high' | 'low';
  };
  isLoading?: boolean;
}

export default function StatCard({ title, value, unit, Icon, description, threshold, isLoading }: StatCardProps) {
  const isAboveThreshold = threshold && value !== undefined && (
    (threshold.type === 'low') ? value < threshold.normal : value > threshold.normal
  );
  
  const cardClasses = cn(
    "transition-all duration-300",
    isAboveThreshold ? "bg-destructive/10 border-destructive" : ""
  );

  return (
    <Card className={cardClasses}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
            <Skeleton className="h-8 w-3/4" />
        ) : value !== undefined ? (
          <div className="text-2xl font-bold">
            {value.toFixed(1)}
            {unit}
          </div>
        ) : (
           <div className="text-2xl font-bold">-</div>
        )}
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

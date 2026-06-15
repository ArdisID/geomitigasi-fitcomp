"use client";

import { AlertTriangle, Calendar, Clock, MapPin } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n/context";
import { infrastructureAssets } from "@/lib/mock-data";

const conditionVariant: Record<
  string,
  "success" | "secondary" | "warning" | "danger"
> = {
  excellent: "success",
  good: "success",
  fair: "warning",
  poor: "danger",
  critical: "danger",
};

const conditionScore: Record<string, number> = {
  excellent: 95,
  good: 80,
  fair: 60,
  poor: 35,
  critical: 15,
};

export function InfrastructureContent() {
  const { t } = useI18n();
  const criticalCount = infrastructureAssets.filter(
    (a) => a.condition === "critical" || a.condition === "poor"
  ).length;

  return (
    <DashboardShell
      title={t.infrastructure.title}
      description={t.infrastructure.description}
    >
      <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" />
        {t.common.lastUpdated}: 2 {t.common.minutesAgo}
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Total Assets</p>
            <p className="mt-1 text-3xl font-bold">{infrastructureAssets.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Needs Attention</p>
            <p className="mt-1 text-3xl font-bold text-warning">{criticalCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Avg Risk Score</p>
            <p className="mt-1 text-3xl font-bold">
              {Math.round(
                infrastructureAssets.reduce((s, a) => s + a.riskScore, 0) /
                  infrastructureAssets.length
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4">
        {infrastructureAssets.map((asset) => (
          <Card key={asset.id}>
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-foreground">{asset.name}</h3>
                    <Badge variant="outline">{asset.type}</Badge>
                    <Badge variant={conditionVariant[asset.condition]}>
                      {asset.condition}
                    </Badge>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {asset.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {asset.lastInspection}
                    </span>
                    <span className="font-mono">{asset.id}</span>
                  </div>
                </div>
                <div className="w-full sm:w-48">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Health Score</span>
                    <span className="font-semibold">
                      {conditionScore[asset.condition]}%
                    </span>
                  </div>
                  <Progress value={conditionScore[asset.condition]} className="mt-1.5" />
                  {asset.riskScore >= 70 && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-danger">
                      <AlertTriangle className="h-3 w-3" />
                      Risk: {asset.riskScore}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

"use client";

import { Clock, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { RiskBadge } from "@/components/dashboard/risk-badge";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toast } from "@/components/ui/toast";
import { useI18n } from "@/lib/i18n/context";
import { citizenReports as initialReports } from "@/lib/mock-data";
import type { CitizenReport } from "@/types";

const statusVariant: Record<
  string,
  "warning" | "secondary" | "success" | "danger"
> = {
  pending: "warning",
  verified: "secondary",
  "in-progress": "secondary",
  resolved: "success",
};

export function ReportingContent() {
  const { t, locale } = useI18n();
  const [reports, setReports] = useState<CitizenReport[]>(initialReports);
  const [showToast, setShowToast] = useState(false);
  const [newReportId, setNewReportId] = useState("");
  const [activeTab, setActiveTab] = useState("reports");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const title = (form.elements.namedItem("title") as HTMLInputElement).value;
    const category = (form.elements.namedItem("category") as HTMLInputElement)
      .value;
    const location = (form.elements.namedItem("location") as HTMLInputElement)
      .value;

    const id = `CR-${2850 + reports.length}`;
    const newReport: CitizenReport = {
      id,
      title: title || "New flood incident report",
      category: category || "Flooding",
      status: "pending",
      location: location || "Jakarta",
      reportedAt: new Date().toISOString(),
      priority: "moderate",
    };

    setReports((prev) => [newReport, ...prev]);
    setNewReportId(id);
    setShowToast(true);
    setActiveTab("reports");
    form.reset();
  };

  return (
    <>
      <Toast
        title={t.reporting.successTitle}
        message={`${t.reporting.successMessage} (${newReportId})`}
        show={showToast}
        onClose={() => setShowToast(false)}
      />

      <DashboardShell
        title={t.reporting.title}
        description={t.reporting.description}
      >
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList>
            <TabsTrigger value="reports">{t.reporting.allReports}</TabsTrigger>
            <TabsTrigger value="submit">
              {t.reporting.submitReport}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {reports.map((report) => (
                <Card
                  key={report.id}
                  className={
                    report.id === newReportId
                      ? "ring-2 ring-success ring-offset-2"
                      : undefined
                  }
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {report.id}
                      </span>
                      <RiskBadge level={report.priority} />
                    </div>
                    <h3 className="mt-2 font-semibold text-foreground">
                      {report.title}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="outline">{report.category}</Badge>
                      <Badge variant={statusVariant[report.status]}>
                        {t.status[report.status]}
                      </Badge>
                    </div>
                    <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {report.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {new Date(report.reportedAt).toLocaleString(
                          locale === "id" ? "id-ID" : "en-US"
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="submit">
            <Card className="max-w-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-primary" aria-hidden="true" />
                  {t.reporting.newReport}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="title">{t.reporting.incidentTitle}</Label>
                    <Input
                      id="title"
                      name="title"
                      placeholder={t.reporting.incidentPlaceholder}
                      required
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="category">{t.reporting.category}</Label>
                      <Input
                        id="category"
                        name="category"
                        placeholder={t.reporting.categoryPlaceholder}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">{t.reporting.location}</Label>
                      <Input
                        id="location"
                        name="location"
                        placeholder={t.reporting.locationPlaceholder}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">
                      {t.reporting.descriptionLabel}
                    </Label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      className="flex w-full rounded-md border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder={t.reporting.descriptionPlaceholder}
                    />
                  </div>
                  <Button type="submit">{t.reporting.submitBtn}</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DashboardShell>
    </>
  );
}

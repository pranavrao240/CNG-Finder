import { useEffect, useState } from 'react';

export type ReportAvailability = 'Available' | 'Out of Stock' | 'Long Queue';

export interface StationReport {
  id: string;
  stationId: string;
  stationName: string;
  status: ReportAvailability;
  reportedAt: string;
}

const INITIAL_REPORTS: StationReport[] = [
  {
    id: 'r1',
    stationId: '1',
    stationName: 'Green Valley CNG',
    status: 'Available',
    reportedAt: '2 min ago',
  },
  {
    id: 'r2',
    stationId: '2',
    stationName: 'Metro CNG Station',
    status: 'Long Queue',
    reportedAt: '18 min ago',
  },
  {
    id: 'r3',
    stationId: '4',
    stationName: 'City Fuel CNG',
    status: 'Out of Stock',
    reportedAt: '1 hr ago',
  },
  {
    id: 'r4',
    stationId: '3',
    stationName: 'Shiv Shakti CNG',
    status: 'Available',
    reportedAt: 'Yesterday',
  },
];

let reportsStore: StationReport[] = [...INITIAL_REPORTS];
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

export function addStationReport(
  stationId: string,
  stationName: string,
  status: ReportAvailability
): StationReport {
  const newReport: StationReport = {
    id: `r-${Date.now()}`,
    stationId,
    stationName,
    status,
    reportedAt: 'Just now',
  };
  reportsStore = [newReport, ...reportsStore];
  emitChange();
  return newReport;
}

export function getLatestReportForStation(stationId: string, reports: StationReport[]) {
  return reports.find((r) => r.stationId === stationId);
}

export function useStationReports() {
  const [reports, setReports] = useState<StationReport[]>(reportsStore);

  useEffect(() => {
    const listener = () => setReports(reportsStore);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  // Baseline matches profile's 12 historical reports + any newly added ones
  const totalCount = 12 + Math.max(0, reports.length - INITIAL_REPORTS.length);

  return { reports, totalCount };
}

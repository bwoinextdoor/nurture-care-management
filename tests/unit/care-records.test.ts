import { describe, expect, it } from "vitest";
import { dailyLogs, handovers, huddles, medicationChartData, safeguardingReports, searchRecords } from "@/features/care-records/mock-data";

describe("two-week synthetic care record", () => {
  it("keeps all daily modules aligned to the same 14 dates", () => {
    expect(dailyLogs).toHaveLength(14);
    expect(handovers).toHaveLength(14);
    expect(huddles).toHaveLength(14);
    expect(medicationChartData).toHaveLength(14);
  });

  it("includes two searchable safeguarding escalations", () => {
    expect(safeguardingReports).toHaveLength(2);
    expect(searchRecords.filter((record) => record.module === "Safeguarding")).toHaveLength(2);
    expect(dailyLogs.filter((log) => log.incident)).toHaveLength(4);
  });
});

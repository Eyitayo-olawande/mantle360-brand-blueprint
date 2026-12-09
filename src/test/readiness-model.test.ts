import { describe, expect, it } from "vitest";
import { areaScore, maturityLevel, overallScore } from "@/lib/readiness-model";

describe("readiness scoring", () => {
  it("area score is the average answer over 4 as a percentage", () => {
    expect(areaScore([4, 4, 4, 4])).toBe(100);
    expect(areaScore([2, 2, 2, 2])).toBe(50);
    expect(areaScore([0, 1, 2, 3])).toBe(38);
  });
  it("overall score is the mean of area scores", () => {
    expect(overallScore([100, 50, 0, 50, 50])).toBe(50);
  });
  it("maps scores to maturity levels at 40, 60 and 80", () => {
    expect(maturityLevel(39).name).toBe("Fragmented");
    expect(maturityLevel(40).name).toBe("Emerging");
    expect(maturityLevel(59).name).toBe("Emerging");
    expect(maturityLevel(60).name).toBe("Developing");
    expect(maturityLevel(80).name).toBe("Connected");
  });
});

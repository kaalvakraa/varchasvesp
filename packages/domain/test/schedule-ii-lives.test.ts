import { describe, expect, it } from "vitest";
import { ASSET_CLASS_PRESETS } from "../src/depreciation.js";

// CA-011: Schedule II (Companies Act 2013) Part C useful lives for buildings, as the owner's decision sheet gives them.
describe("Schedule II building lives (CA-011)", () => {
  const life = (key: string) => ASSET_CLASS_PRESETS.find((p) => p.key === key)?.lifeYears;

  it("RCC frame buildings other than factories: 60 years", () => {
    expect(life("building")).toBe(60);
    expect(ASSET_CLASS_PRESETS.find((p) => p.key === "building")!.name).toMatch(/RCC frame/);
  });

  it("buildings other than factories that are not RCC frame structures: 30 years", () => {
    expect(life("building_non_rcc")).toBe(30);
    expect(ASSET_CLASS_PRESETS.find((p) => p.key === "building_non_rcc")).toMatchObject({ itBlock: "building", itRate: 10 });
  });

  it("factory buildings: 30 years", () => {
    expect(life("factory_building")).toBe(30);
  });

  it("preset keys are unique and names fit the 60-character class name column", () => {
    expect(new Set(ASSET_CLASS_PRESETS.map((p) => p.key)).size).toBe(ASSET_CLASS_PRESETS.length);
    for (const p of ASSET_CLASS_PRESETS) {
      expect([...p.name].length, p.key).toBeLessThanOrEqual(60);
      expect([...p.nameHi].length, p.key).toBeLessThanOrEqual(60);
    }
  });
});

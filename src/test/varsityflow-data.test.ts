import { describe, expect, it } from "vitest";

import { demoFixtures, filterFixturesByCategory } from "@/lib/varsityflow-data";

describe("VarsityFlow fixture filters", () => {
  it("shows every illustrative fixture when All is selected", () => {
    const fixtures = filterFixturesByCategory(demoFixtures, "All");

    expect(fixtures).toHaveLength(5);
    expect(fixtures.map((fixture) => fixture.home)).toEqual([
      "Falcons FC",
      "Campus Comets",
      "North Hawks",
      "Sky Spikers",
      "River Wolves",
    ]);
  });

  it("shows only Football fixtures when Football is selected", () => {
    expect(filterFixturesByCategory(demoFixtures, "Football").map((fixture) => fixture.home)).toEqual([
      "Falcons FC",
      "River Wolves",
    ]);
  });

  it("shows only Cricket fixtures when Cricket is selected", () => {
    expect(filterFixturesByCategory(demoFixtures, "Cricket").map((fixture) => fixture.home)).toEqual([
      "Campus Comets",
    ]);
  });

  it("shows only Basketball fixtures when Basketball is selected", () => {
    expect(filterFixturesByCategory(demoFixtures, "Basketball").map((fixture) => fixture.home)).toEqual([
      "North Hawks",
    ]);
  });

  it("shows only Volleyball fixtures when Volleyball is selected", () => {
    expect(filterFixturesByCategory(demoFixtures, "Volleyball").map((fixture) => fixture.home)).toEqual([
      "Sky Spikers",
    ]);
  });
});
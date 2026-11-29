import { beforeEach, describe, expect, it, vi } from "vitest";
import { setupTests } from "../vitest.setup";
import {
  __testExports,
  init,
  resolveFirstStatRef,
  STAT_BY_REF_V2,
} from "@/assets/data";

describe("augmentsToLookup", () => {
  setupTests();

  beforeEach(async () => {
    // Set a filter that allows all augments to pass through.
    // Load the language data required for the tests.
    vi.clearAllMocks();
    setupTests();
    await init("en");
  });

  it("should not throw with empty list", () => {
    expect(() => __testExports.augmentsToLookup([])).not.toThrow();
  });
  // Currently disabled
  // test("Searching Iron augment should give 3 types", () => {
  //   AUGMENT_DATA_BY_AUGMENT["Iron Rune"].forEach((augment) => {
  //     expect(augment.augment).toBe("Iron Rune");
  //   });
  //   expect(AUGMENT_DATA_BY_AUGMENT["Iron Rune"].length).toBe(3);
  // });
  it("Random stats should be present", () => {
    expect(STAT_BY_REF_V2("Adds # to # Physical Damage")).toBeTruthy();
    expect(STAT_BY_REF_V2("Adds # to # Lightning Damage")).toBeTruthy();
    expect(STAT_BY_REF_V2("#% to Fire Resistance")).toBeTruthy();
    expect(STAT_BY_REF_V2("Knockback direction is reversed")).toBeTruthy();

    expect(
      STAT_BY_REF_V2("Regenerate # Life per second per Maximum Energy Shield"),
    ).toBeTruthy();
    expect(
      STAT_BY_REF_V2(
        "Increases and Reductions to Minion Attack Speed also affect you",
      ),
    ).toBeTruthy();
    expect(
      STAT_BY_REF_V2(
        "Notable Passive Skills in Radius also grant Projectiles have #% chance for an additional Projectile when Forking",
      ),
    ).toBeTruthy();
    expect(
      STAT_BY_REF_V2("Every Rage also grants #% increased Armour"),
    ).toBeTruthy();
    expect(
      STAT_BY_REF_V2(
        "Recover #% of maximum Life for each Endurance Charge consumed",
      ),
    ).toBeTruthy();
    expect(STAT_BY_REF_V2("#% increased Freeze Buildup")).toBeTruthy();
    expect(STAT_BY_REF_V2("Has Purple Smoke")).toBeTruthy();
    expect(
      STAT_BY_REF_V2("On Corruption, Item gains two Enchantments"),
    ).toBeTruthy();
  });
});

// The trade site lists these stats with "reduced" text, so a "30% reduced"
// roll must be searched as min 30 instead of max -30 (#1008)
describe("trade inverted stats", () => {
  it.each(["en", "de", "ru", "ko"])(
    "%s: reduced ailment effect on you is inverted for trade",
    async (lang) => {
      setupTests();
      await init(lang);
      for (const ref of [
        "#% reduced Magnitude of Ignite on you",
        "#% reduced Effect of Chill on you",
        "#% reduced effect of Shock on you",
      ]) {
        expect(resolveFirstStatRef(ref).trade.inverted, ref).toBe(true);
      }
    },
  );
});

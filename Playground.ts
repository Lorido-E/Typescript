/*
    When to use Record?
    I want an object with specific keys and consistent value types

    satisfies
    Check that this object follows the rules, but don’t change its real type
*/

type FeatureKeys = "login" | "dashboard" | "settings";

type myRecord = Record<FeatureKeys, "enabled" | "disabled">;

const featureFlags = {
  login: "enabled",
  dashboard: "disabled",
  settings: "enabled",
} satisfies myRecord;




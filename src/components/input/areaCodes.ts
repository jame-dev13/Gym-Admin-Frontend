import type { AreaCode } from "./InputTypes";

export const AREA_CODES = [
  { value: "+1", label: "EU (+1)" },
  { value: "+52", label: "MX (+52)" },
] as const satisfies ReadonlyArray<{ value: AreaCode; label: string }>;

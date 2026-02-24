import type { BetStatus, Sport } from "../types/bet";

export const BET_STATUSES: { value: BetStatus; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "won",     label: "Won"     },
  { value: "lost",    label: "Lost"    },
  { value: "push",    label: "Push"    },
];

export const SPORTS: { value: Sport; label: string }[] = [
  { value: "football",   label: "Football"   },
  { value: "basketball", label: "Basketball" },
  { value: "tennis",     label: "Tennis"     },
  { value: "baseball",   label: "Baseball"   },
  { value: "hockey",     label: "Hockey"     },
  { value: "soccer",     label: "Soccer"     },
  { value: "mma",        label: "MMA"        },
  { value: "other",      label: "Other"      },
];
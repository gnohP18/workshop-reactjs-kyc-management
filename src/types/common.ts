import type { KycSubmission } from "./kyc";

export type SortField = keyof KycSubmission;
export type SortOrder = "asc" | "desc";
export type ClaimStatus =
  | "Draft"
  | "Ready"
  | "Submitted"
  | "Accepted"
  | "Rejected"
  | "Resubmit";

export type Claim = {
  number: string;
  patient: string;
  date: string;
  amount: string;
  status: ClaimStatus;
  patientName?: string;
  patientId?: string;
  medicalAid?: string;
  memberNumber?: string;
  serviceCode?: string;
  serviceDescription?: string;
  diagnosisCode?: string;
  diagnosis?: string;
  submissionReference?: string;
  submittedAt?: string;
  rejectionReason?: string;
  bureauFeedback?: string;
};

const seedClaims = require("@/data/mock-claims.json") as Claim[];
let claims = seedClaims.map((claim) => ({ ...claim }));
const listeners = new Set<() => void>();

function publish() {
  listeners.forEach((listener) => listener());
}

export function readClaims() {
  return claims;
}

export function readClaim(number: string) {
  return claims.find((claim) => claim.number === number) ?? null;
}

export function subscribeToClaims(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function addClaim(claim: Claim) {
  claims = [claim, ...claims];
  publish();
}

export function updateClaim(updated: Claim) {
  const current = claims.find((claim) => claim.number === updated.number);
  if (!current || current.status === "Rejected") {
    return;
  }
  storeUpdatedClaim(updated);
}

export function updateRejectedClaim(updated: Claim) {
  const current = claims.find((claim) => claim.number === updated.number);
  if (current?.status !== "Rejected") return;
  storeUpdatedClaim(updated);
}

function storeUpdatedClaim(updated: Claim) {
  claims = claims.map((claim) =>
    claim.number === updated.number ? updated : claim,
  );
  publish();
}

export function deleteClaim(number: string) {
  claims = claims.filter((claim) => claim.number !== number);
  publish();
}

export function readSeedClaims() {
  return seedClaims;
}

import React from 'react';
import { formatChi, isValidChi } from '../utils/identifiers';
import { IdentifierDisplayBase } from '../PatientIdentifierDisplay/IdentifierDisplayBase';
import type { IdentifierFlag } from '../PatientIdentifierDisplay/IdentifierDisplayBase';

export interface ChiDisplayProps {
  /** Community Health Index number, 10 digits, with or without spaces. A leading 0 is part of the number (G14 1.1). */
  value: string | null | undefined;
  /** Optional label; the patient banner uses "CHI No." (G14 1.3). */
  label?: string;
  /** Definition for the label tooltip (PAB-0047). */
  definition?: string;
  /** Text when no CHI number is held (PAB-0019). Default "Not Known". */
  unknownText?: string;
  /** Flag a value that is not 10 digits, has no real date in its first six digits or fails both check digits. Shown exactly as supplied. Default true. */
  flagInvalid?: boolean;
  /** Digit grouping. Default `CHI_NUMBER_GROUPING` (G14 1.3). */
  groups?: ReadonlyArray<number>;
  /** Makes the number a button that opens the record (PAB-0048). */
  onOpenRecord?: () => void;
  className?: string;
}

/** CHI number display for NHS Scotland; an invalid number is shown as supplied with "not a valid CHI number" in text (G14 1.1 to 1.3). */
export function ChiDisplay({ value, label, definition, unknownText, flagInvalid = true, groups, onOpenRecord, className }: ChiDisplayProps) {
  const raw = (value ?? '').trim();
  const formatted = isValidChi(raw) ? formatChi(raw, groups) : null;
  const flags: IdentifierFlag[] = [];
  if (raw && flagInvalid && !formatted) flags.push({ text: 'not a valid CHI number', tone: 'warning' });
  return (
    <IdentifierDisplayBase
      kind="chi"
      raw={raw}
      formatted={formatted}
      flags={flags}
      label={label}
      definition={definition}
      unknownText={unknownText}
      onOpenRecord={onOpenRecord}
      className={className}
    />
  );
}

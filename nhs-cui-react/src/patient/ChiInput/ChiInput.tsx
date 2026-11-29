import React from 'react';
import { chiError, sanitiseChiInput } from '../utils/identifiers';
import { IdentifierTextInput } from '../PatientIdentifierInput/IdentifierTextInput';

export interface ChiInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'onChange' | 'size' | 'maxLength' | 'type'> {
  /** Visible label. Default "CHI number" (forms; banners use "CHI No.", G14 1.3). */
  label?: string;
  /** Hint below the label. Default "10 digits, e.g. 0101011113". Pass "" for none. */
  hint?: string;
  /** Tooltip on the box. */
  tooltip?: string;
  /** Controlled value (digits, with or without spaces). A leading 0 is part of the number: hold it as text (G14 1.1). */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Called with the value as shown and the digits only. */
  onChange?: (formatted: string, digits: string) => void;
  /** Empty value is an error once the field is left. Default false. */
  required?: boolean;
  /** Error from the consumer, for example after a CHI search. Overrides built-in validation. */
  error?: string;
  /** Called when validity changes: 10 digits, a real DDMMYY date, Modulus 11 or Modulus 10 check digit (G14 1.2). */
  onValidityChange?: (valid: boolean) => void;
}

/**
 * Community Health Index (CHI) number input for NHS Scotland (G14 1.1 to 1.3). Digits only; letters are refused. Length,
 * the date in the first six digits and the check digit (Modulus 11, or Modulus 10 for numbers issued from August 2026)
 * are checked when the field is left; nothing is corrected, so a number that has lost its leading 0 is reported, not padded.
 */
export const ChiInput = React.forwardRef<HTMLInputElement, ChiInputProps>(function ChiInput(
  { label = 'CHI number', hint = '10 digits, e.g. 0101011113', tooltip = 'Enter the Community Health Index (CHI) number', required = false, onChange, ...rest },
  ref,
) {
  return (
    <IdentifierTextInput
      {...rest}
      ref={ref}
      blockClass="cui-chi-input"
      label={label}
      hint={hint || undefined}
      tooltip={tooltip}
      required={required}
      inputMode="numeric"
      widthCh={12}
      significant={/\d/}
      sanitise={(raw) => {
        const s = sanitiseChiInput(raw);
        return {
          display: s.display,
          normalised: s.digits,
          note: s.hadLetters ? 'Only numbers can be entered in a CHI number.' : s.overflow ? 'A CHI number has 10 digits. Extra digits were not entered.' : undefined,
        };
      }}
      refusePaste={(text) => (/[A-Za-z]/.test(text) ? 'The pasted text contains letters and was not entered. A CHI number is 10 digits.' : null)}
      validate={(digits) => chiError(digits, { required })}
      isComplete={(digits) => digits.length === 10}
      onChange={onChange}
    />
  );
});

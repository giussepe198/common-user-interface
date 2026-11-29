# ChiInput

A single text box for entering an NHS Scotland Community Health Index (CHI) number, which checks the length, the date in the first six digits and the check digit when the field is left.

## When to use

- Recording or searching for a patient's CHI number in Scotland (G14 section 1).
- Use `PatientIdentifierInput` when the identifier type is chosen at run time; with `<ClinicalLocaleProvider region="GB" nation="SCT">` it picks this control.

## What you provide

- `value`/`onChange(shown, digits)` or `defaultValue`; `label` (default "CHI number"), `hint`, `required`, `error` (for example from a CHI search), `onValidityChange`.
- Hold the value as text. A CHI number can start with 0 and loses it if stored as a number.

```tsx
<ChiInput value={chi} onChange={(shown, digits) => setChi(digits)} required />
```

## Guidance implemented

- G14 1.1 [M]: exactly 10 digits; the first six are a real date as DDMMYY.
- G14 1.2 [M]: the check digit may be Modulus 11 (weights 10 to 2) or, for numbers issued from 1 August 2026, Modulus 10 (Luhn). Either is accepted.
- G14 1.1 [suggested]: a 9-digit value gets its own message ("check that a leading 0 is not missing"). The number is never padded for the user (AU-X-03 principle: nothing is corrected silently).
- G14 1.3 [UNCERTAIN]: shown as ten unbroken digits. No source sets a grouping; change `CHI_NUMBER_GROUPING` if your board uses one.
- Letters are refused; a paste containing letters is refused whole with a note, as `NhsNumberInput` does (NUM-0018) [suggested].
- Messages [suggested]: "Enter the CHI number", "The CHI number must have 10 digits", "A CHI number starts with a date of birth as DDMMYY. Check the first 6 digits", "This is not a valid CHI number. Check the digits and try again".
- Check logic follows the Open Health Technology Foundation's `nhs-number-js` and is tested against its conformance vectors and the Public Health Scotland examples.

## Do and don't

- Do treat a passing check as an input check only. It does not show the number was issued or belongs to this person; confirm identity through a CHI search.
- Do expect some other systems to reject a Modulus 10 number for a while after August 2026 (G14 1.2).
- Don't fill the date of birth or sex from the CHI number. The century is ambiguous and the ninth digit is not a reliable record of sex (G14 1.1).
- Don't use this control for an NHS Number: a valid NHS Number is not a valid CHI number.

## Accessibility

- Visible `<label for>`; hint, note, error and warning linked with `aria-describedby`.
- `inputmode="numeric"`; errors use `role="alert"` and `aria-invalid`.

## Regional behaviour

- Scotland only (GB with `nation="SCT"`). The rest of GB uses `NhsNumberInput`; AU `IhiInput`; NZ `NhiInput`.
- Sources: Public Health Scotland, Working with CHI numbers https://code.publichealthscotland.scot/phsmethods/articles/chi-operations.html ; PHS data dictionary, CHI Number.

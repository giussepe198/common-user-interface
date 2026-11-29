# Release notes

## 0.2.0 (2026-11-30): Scotland (CHI number)

NHS Scotland is now supported as a nation within the GB region. Set it once on the provider:

```tsx
<ClinicalLocaleProvider region="GB" nation="SCT">
```

Nothing changes for existing GB, AU or NZ hosts. See `docs/guidance-notes/G14-scotland.md` for the rules and sources.

### Added

- `ChiInput` and `ChiDisplay`, and the `chi` identifier type in `PatientIdentifierInput` and `PatientIdentifierDisplay`.
- `isValidChi`, `chiError`, `formatChi` and `sanitiseChiInput`. A CHI number is valid when it has ten digits, starts with a
  real date as DDMMYY, and has a correct Modulus 11 or Modulus 10 check digit (Modulus 10 is used for CHI numbers issued
  from 1 August 2026).
- `nation` on `ClinicalLocaleProvider` and `ClinicalLocale` (type `ClinicalNation`). It is ignored outside GB.
- A `chi` field on list, handover and mental health patient rows, and `chi` as a search alias in `PatientList`.
- Guidance note G14 (Scotland) and a "Scotland (G14)" section in `docs/DECISIONS.md`.

### Changed

- With `nation="SCT"`, `PatientBanner`, `MicroPatientBanner`, `MobilePatientHeader`, `PatientDetailsSheet`,
  `PatientIdentificationCell` and `HandoverTaskList` show the CHI number as the patient identifier, and
  `PatientIdentifierInput` defaults to it.
- The NHS Number is not shown by default in Scotland. Pass `identifierTypes={['chi', 'nhs']}` to show both.

### Good to know

- The date of birth and sex are never derived from a CHI number.
- A 9-digit value is reported as probably missing its leading 0. It is not padded.
- The banner label "CHI No." and the ungrouped ten-digit display are suggested defaults; no published standard sets them.
- Some Scottish systems may still reject Modulus 10 CHI numbers that these controls accept.
- Not built: Scottish ethnic group and sex code lists, PEWS (Scotland), maternity MEWS and IRIC reporting. G14 records them.

The CHI check logic is ported from [ohtf/nhs-number-js](https://github.com/ohtf/nhs-number-js) (MIT), with thanks to
Marcus Baw.

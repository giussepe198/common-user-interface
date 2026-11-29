# ChiDisplay

Read-only NHS Scotland CHI number: ten digits with the leading zero kept, and an invalid number flagged in words.

## When to use

- Banners, headers and lists in Scotland, in place of the NHS Number (G14 1.4).

## What you provide

- `value` (text), optional `label` ("CHI No." in banners), `flagInvalid` (default true), `groups`, `onOpenRecord`.

```tsx
<ChiDisplay label="CHI No." value="0101011113" />
```

## Guidance implemented

- G14 1.1, 1.2 [M]: 10 digits, a real DDMMYY date, Modulus 11 or Modulus 10 check digit. A value that fails is shown exactly as supplied with "not a valid CHI number".
- G14 1.3 [UNCERTAIN]: ten unbroken digits; no source sets a grouping (`groups` or `CHI_NUMBER_GROUPING` changes it).
- G14 1.3 [suggested]: banner label "CHI No.", by analogy with "NHS No." (PAB-0036). Public Health Scotland writes "CHI Number" and sets no screen label.
- PAB-0019: "Not Known" when no number is held.

## Do and don't

- Do keep the number as text so a leading 0 is not lost.
- Don't show the date of birth or sex worked out from the number (G14 1.1).

## Accessibility

- The flag is text; the icon is decorative.

## Regional behaviour

- Scotland only (GB with `nation="SCT"`).

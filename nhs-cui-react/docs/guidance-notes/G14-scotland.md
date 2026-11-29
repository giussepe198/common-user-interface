# Scotland localisation (NHS Scotland)

Purpose: say what a control library built from the NHS CUI guidance must change for NHS Scotland. Scotland is treated as GB with a nation setting (`<ClinicalLocaleProvider region="GB" nation="SCT">`), because almost everything follows the GB rules; this note lists the differences and what was built.

Research date: 30-Nov-2026. Markers as in G10 and G11: **[VERIFIED Sn]** read on the cited page; **[UNCERTAIN]** not confirmed from a primary source (often "no rule was found", which is not proof that none exists); **[suggested]** a library design choice the sources do not cover.

## 1. Community Health Index (CHI) number

### 1.1 Structure [VERIFIED S1, S9]

- "The Community Health Index (CHI) is a population register, which is used in Scotland for health care purposes. The CHI number uniquely identifies a person on the index." A 10-character numeric identifier (S9). It "is the equivalent of the NHS NUMBER in England and Wales" (S10).
- "The first 6 digits are the patient's Date of Birth in the format DDMMYY." "Digits 7 and 8 are random." "The 9th number indicates the patient's sex (or gender) - odd for male, even for female." The 10th digit is a check digit (S1).
- **Leading zero.** A CHI number often starts with 0 and "cannot be stored with numeric class"; a 9-digit value "might have just lost a leading zero, this is a common occurrence if the data has passed through Excel" (S1, S2). Hold it as text. The library reports a 9-digit value and does not pad it [suggested: nothing is corrected silently].
- **Do not derive the date of birth.** "It is usually not possible to definitively infer a patient's Date of Birth from the CHI number ... '010120' could be '1 January 1920' or '1 January 2020'" (S1). Also, 01-01-YY has been used when a date of birth was not known (S3).
- **Do not derive sex.** A person can have the recorded value changed, in which case "a new CHI number would be generated and the ninth digit will reflect this gender" (S1). The CHI Management Board has an open item to decouple sex and gender and a long-term aim of a numbering system without date of birth or sex (S3, S6).
- Validity check for the date: the first six digits must be a real calendar date. 29 February needs a year divisible by 4 (the two-digit year cannot reach 1900).

### 1.2 Check digit [VERIFIED S1, S2]

- "Historically, CHIs have used a Modulus-11 (Mod-11) check digit; however, from August 2026 new CHI numbers may instead use either a Mod-11 or a Modulus-10 (Mod-10) (Luhn) check digit." Reason: "There is a limit to the number of possible CHI numbers that can be generated for each combination of date of birth and sex. This limit is being reached for CHI numbers that involve dates of birth on 1st January for certain years" (S1). Start date 1 August 2026 (S7).
- **Modulus 11** (same as the NHS Number): multiply the first nine digits by weights 10 down to 2, sum, take the remainder on division by 11, subtract from 11; 11 becomes 0; the result must equal the tenth digit. A result of 10 can match no digit.
- **Modulus 10** (from the phsmethods source, S2): of the first nine digits, double digits 1, 3, 5, 7 and 9; subtract 9 from any doubled value of 10 or more; sum all nine; the check digit is 10 minus the remainder on division by 10, with 10 becoming 0.
- **Rule built:** a CHI number is valid when it has 10 digits, a real DDMMYY date and either check digit. PHS suggests, as an option to cut false positives, accepting Modulus 10 only for numbers starting 0101; the article does not limit issue to those dates, so the library accepts either check for any date [suggested].
- **Risk.** Some systems were not ready on 1 August 2026 (S7 names EMIS and Winpath), so a number this library accepts may be refused elsewhere.
- Examples (S1, all Modulus 11): 0211165794, 0402070763, 0101011237, 0101336489, 1904851231, 2902960018 valid; 0101010000 invalid checksum; 9999999999 invalid date. Modulus 10 only (computed, not published): 0101010007, 0101201234.
- **Test range [UNCERTAIN].** No range of CHI numbers reserved for testing was found (England has 999). Examples in this library use the published examples and other made-up numbers; none is flagged as a test number.

### 1.3 Label and display

- **Label [suggested].** No source sets a screen label. PHS writes "CHI Number" (S9). The library uses "CHI number" in forms and "CHI No." in banners and lists, by analogy with "NHS No." (PAB-0036). Both are overridable.
- **Grouping [UNCERTAIN].** No grouping is specified anywhere; PHS gives only "10 characters". The library shows ten unbroken digits (`CHI_NUMBER_GROUPING`, configurable).

### 1.4 Place in patient identification

- Board policy is consistent although no national wristband standard was found [UNCERTAIN]: NHS Lothian requires "the patient's surname, first name, date of birth, and Community Health Index (CHI) number as standard" (S14). So the banner, micro banner, list cell, handover list and mobile header use the GB layout with the CHI number in place of the NHS Number, shown as "Not Known" when none is held.
- "CHI is mandatory on all clinical communications", but there may be none when a patient presents; local hospital numbers "may be used locally, in conjunction with the CHI number or in the absence of the CHI number" (S9). Use the `mrn` identifier for those.
- **NHS number in Scotland.** People on the NHS Central Register also have an NHS number, but "for babies born in Scotland" it is "the civil registration number of their birth" (S12), not a 3-3-4 Modulus 11 number, and Scottish GP systems do not validate it (S13). It is therefore not shown by default in Scotland. A host with cross-border patients can add it with `identifierTypes={['chi', 'nhs']}`; the NHS display will flag any value that is not a Modulus 11 number.

## 2. Same as GB (no change made)

- **Adult early warning score:** NEWS2. "NEWS2 should be used to monitor all acutely ill adult patients" (SIGN 167, S19).
- **Medicines:** dm+d (S24); Yellow Card through the MHRA, with Yellow Card Centre Scotland as a regional centre (S25). No Scottish national inpatient chart, non-administration code list, do-not-use abbreviation list or Tall Man list was found [UNCERTAIN], so the GB lists apply.
- **Addresses, postcodes, telephone numbers, dates, time zone:** UK formats; no Scottish display rule found.
- **Mental health controls** take legal orders from the host, so Mental Health (Care and Treatment) (Scotland) Act 2003 orders need no library change.

## 3. Differences found but not built

These have no GB equivalent in the library yet, so Scotland is not behind GB; they are recorded for whoever builds them.

- **Ethnic group** (S15, Scotland's Census 2022 list, mandatory for SMR): 1A Scottish; 1B Other British; 1C Irish; 1K Gypsy/ Traveller; 1L Polish; 1M Roma; 1N Showman/ Showwoman; 1Z Other white ethnic group; 2A Any mixed or multiple ethnic groups; 3F Pakistani, Scottish Pakistani or British Pakistani; 3G Indian, Scottish Indian or British Indian; 3H Bangladeshi, Scottish Bangladeshi or British Bangladeshi; 3J Chinese, Scottish Chinese or British Chinese; 3Z Other Asian, Scottish Asian or British Asian; 4X African, Scottish African or British African; 5X Caribbean or Black; 6A Arab, Scottish Arab or British Arab; 6Z Other ethnic group; 98 Refused/Not provided by patient; 99 Not known.
- **Sex** (S16): 0 Not known (indeterminate sex, includes intersex); 1 Male; 2 Female; 9 Not specified. The GB sex and gender controls keep the CUI value sets. The Scottish Government 2021 guidance on sex, gender identity and trans status is no longer updated (S18).
- **Paediatric early warning:** PEWS (Scotland), five age charts, distinct from the NHS England PEWS (S20, S21).
- **Maternity early warning:** moving in 2026 from the colour-scored Scottish MEWS to the numerical national MEWS (S22).
- **Medical device incidents:** staff report to IRIC (NSS), which informs the MHRA (S26). The ADR controls cover medicines only.
- **Terminology in GP data:** Read codes are still in use in Scottish GP systems while SNOMED CT replaces them (S31).
- **Gaelic:** boards have Gaelic Language Plan duties (S28); no source requires Gaelic labels in clinical screens. Labels are overridable.
- **Health board codes:** 14 territorial boards with S08 codes [UNCERTAIN, S32].

## 4. Library changes (checklist)

- `ClinicalLocaleProvider` `nation="SCT"`; `ClinicalLocale.nation`; type `ClinicalNation`.
- Identifier type `chi`; `isValidChi`, `chiError`, `formatChi`, `sanitiseChiInput`; `ChiInput`, `ChiDisplay`; `PatientIdentifierInput` and `PatientIdentifierDisplay`.
- `bannerIdentifierTypes`, `primaryIdentifierOrder`, `listIdentifierOrder` (region plus nation).
- `PatientBanner`, `MicroPatientBanner`, `PatientIdentificationCell` (`chi` field), `HandoverTaskList`, `PatientList` search, mobile header, identity lines and details sheet, mental health person rows.

## Sources

| Ref | Source | URL |
|---|---|---|
| S1 | Public Health Scotland, phsmethods: Working with CHI numbers | https://code.publichealthscotland.scot/phsmethods/articles/chi-operations.html |
| S2 | phsmethods `chi_check.R` | https://raw.githubusercontent.com/Public-Health-Scotland/phsmethods/master/R/chi_check.R |
| S3 | CHI Management Board minutes, 15 Apr 2025 | https://www.scot.nhs.uk/wp-content/uploads/2025-04-15-CHIMB-MINUTES-v1.0.pdf |
| S6 | CHI Management Board minutes, 13 Jan 2026 | https://www.scot.nhs.uk/wp-content/uploads/2026-01-13-CHIMB-MINUTES-v1.0.pdf |
| S7 | CHI Management Board minutes, 21 Jul 2026 | https://www.scot.nhs.uk/wp-content/uploads/2026-07-21-CHIMB-MINUTES-v1.0.pdf |
| S9 | PHS data dictionary: CHI Number | https://publichealthscotland.scot/resources-and-tools/health-intelligence-and-data-management/national-data-catalogue/data-dictionary/search-the-data-dictionary/chi-number/ |
| S10 | NHS Data Dictionary: Community Health Index Number | https://archive.datadictionary.nhs.uk/DD%20Release%20July%202026/attributes/community_health_index_number.html |
| S12 | National Records of Scotland: NHS Central Register privacy notice | https://nrscotland.gov.uk/publications/nhs-central-register-nhscr-privacy-notice |
| S13 | Vision help: Scotland and England differences for registration links | https://help.visionhealth.co.uk/DLM930/Registration_Links/Content/B_Getting_Started/Scotland_England_Differences_for_RegLinks.htm |
| S14 | NHS Lothian Patient Identification Procedure v3.1 | https://policyonline.nhslothian.scot/wp-content/uploads/2023/03/Patient%20Identification%20Procedure.pdf |
| S15 | PHS data dictionary: Ethnic Group | https://publichealthscotland.scot/resources-and-tools/health-intelligence-and-data-management/national-data-catalogue/data-dictionary/search-the-data-dictionary/ethnic-group/ |
| S16 | PHS data dictionary: Sex | https://publichealthscotland.scot/resources-and-tools/health-intelligence-and-data-management/national-data-catalogue/data-dictionary/search-the-data-dictionary/sex/ |
| S18 | Scottish Government sex and gender data guidance: covering note | https://www.gov.scot/publications/data-collection-publication-guidance-sex-gender-identity-trans-status/pages/covering-note/ |
| S19 | SIGN 167: early warning scores | https://rightdecisions.scot.nhs.uk/care-of-deteriorating-patients-sign/early-warning-scores |
| S20, S21 | Healthcare Improvement Scotland: PEWS and PEWS charts | https://www.healthcareimprovementscotland.scot/?p=15988 ; https://www.healthcareimprovementscotland.scot/?p=24271 |
| S22 | HIS national MEWS webinar slides, Apr 2026 | https://www.healthcareimprovementscotland.scot/wp-content/uploads/2026/05/SPSP-MEWS-webinar-slides-April-2026.pdf |
| S24 | NSS nDCVP contractor webinar, Apr 2023 | https://www.nss.nhs.scot/media/4156/2023-04-27-ndcvp-contractor-webinar.pdf |
| S25 | Yellow Card Centre Scotland | https://www.yccscotland.scot.nhs.uk/ |
| S26 | NSS: IRIC and reporting adverse incidents | https://www.nss.nhs.scot/health-facilities/incidents-and-alerts/learn-more-about-iric/an-introduction-to-iric-and-reporting-adverse-incidents/ |
| S28 | NHS Highland Gaelic Language Plan 2023-2028 | https://www.nhshighland.scot.nhs.uk/news/2023/11/nhs-highland-launches-gaelic-language-plan-for-2023-2028/ |
| S31 | SCIMP: clinical terminologies | https://www.scimp.scot.nhs.uk/snomed-ct-2 |
| S32 | PHS open data: geography codes and labels | https://www.opendata.nhs.scot/dataset/geography-codes-and-labels |

CHI check logic and test vectors: Open Health Technology Foundation, `nhs-number-js` (MIT), https://github.com/ohtf/nhs-number-js

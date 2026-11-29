import React, { createContext, useContext, useMemo } from 'react';

/**
 * Jurisdiction whose standards a control follows.
 * GB: NHS CUI as written. AU: ACSQHC, ADHA, ABS/METeOR, Australia Post. NZ: HISO, HQSC, Stats NZ, NZ Post.
 * See docs/guidance-notes/G10-australia.md and G11-new-zealand.md.
 */
export type ClinicalRegion = 'GB' | 'AU' | 'NZ';

/**
 * Nation within GB whose health service differs from the NHS CUI default. Only Scotland so far: the CHI number is the
 * patient identifier (docs/guidance-notes/G14-scotland.md); everything else follows GB. Ignored outside GB.
 */
export type ClinicalNation = 'SCT';

export interface ClinicalLocale {
  region: ClinicalRegion;
  /** GB only: 'SCT' for NHS Scotland (CHI number). Undefined is the NHS CUI default (NHS Number). */
  nation?: ClinicalNation;
  /** IANA time zone used for "now", daylight-saving notices and scheduling. */
  timeZone: string;
  /**
   * The zone instants are shown and entered in, set when the host names a zone (`ClinicalLocaleProvider` `timeZone`):
   * the facility's zone (AU-DT-07), so a device elsewhere still shows the facility's times. Undefined: the device's zone.
   */
  displayTimeZone?: string;
  /** BCP 47 tag for the region's English. */
  language: 'en-GB' | 'en-AU' | 'en-NZ';
  /** NZ only: show te reo Māori labels alongside English where a standard value set defines them. */
  teReoLabels: boolean;
}

export const DEFAULT_TIME_ZONES: Record<ClinicalRegion, string> = {
  GB: 'Europe/London',
  AU: 'Australia/Sydney',
  NZ: 'Pacific/Auckland',
};

const LANGUAGE: Record<ClinicalRegion, ClinicalLocale['language']> = { GB: 'en-GB', AU: 'en-AU', NZ: 'en-NZ' };

export function makeClinicalLocale(region: ClinicalRegion = 'GB', overrides: Partial<Omit<ClinicalLocale, 'region'>> = {}): ClinicalLocale {
  return { region, timeZone: DEFAULT_TIME_ZONES[region], language: LANGUAGE[region], teReoLabels: false, ...overrides };
}

const LocaleContext = createContext<ClinicalLocale>(makeClinicalLocale('GB'));

export interface ClinicalLocaleProviderProps {
  region: ClinicalRegion;
  /** GB only: 'SCT' switches patient identification to the CHI number (G14). Ignored for AU and NZ. */
  nation?: ClinicalNation;
  /**
   * Defaults per region: Europe/London, Australia/Sydney, Pacific/Auckland. Use e.g. Australia/Brisbane, Australia/Perth,
   * Pacific/Chatham as needed. A zone given here is also the zone every control shows and takes times in, whatever
   * the device's zone; without one, controls show the device's zone.
   */
  timeZone?: string;
  teReoLabels?: boolean;
  children: React.ReactNode;
}

/** Sets the jurisdiction for every control below it. Controls also accept a `region` prop that overrides this. */
export function ClinicalLocaleProvider({ region, nation, timeZone, teReoLabels, children }: ClinicalLocaleProviderProps) {
  const value = useMemo(
    () =>
      makeClinicalLocale(region, {
        ...(nation && region === 'GB' ? { nation } : {}),
        ...(timeZone ? { timeZone, displayTimeZone: timeZone } : {}),
        ...(teReoLabels != null ? { teReoLabels } : {}),
      }),
    [region, nation, timeZone, teReoLabels],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/** Current locale; a component's own `region` prop wins over the provider. */
export function useClinicalLocale(regionOverride?: ClinicalRegion): ClinicalLocale {
  const ctx = useContext(LocaleContext);
  return useMemo(
    () => (regionOverride && regionOverride !== ctx.region ? makeClinicalLocale(regionOverride) : ctx),
    [ctx, regionOverride],
  );
}

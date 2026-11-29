import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { ChiDisplay } from './ChiDisplay';

afterEach(cleanup);

const digits = (s: string | null) => (s ?? '').replace(/(\d) (?=\d)/g, '$1');

describe('ChiDisplay', () => {
  it('shows all ten digits with a label, leading zero kept', () => {
    const { container } = render(<ChiDisplay label="CHI No." value="0607230002" />);
    expect(digits(container.textContent)).toBe('CHI No. 0607230002');
  });
  it('a Modulus 10 number is not flagged (G14 1.2)', () => {
    const { container } = render(<ChiDisplay value="0101201234" />);
    expect(container.textContent).not.toMatch(/not a valid/);
  });
  it('invalid value shown exactly as supplied with a warning in text', () => {
    const { container } = render(<ChiDisplay value="607230002" />);
    expect(container.textContent).toBe('607230002 not a valid CHI number');
  });
  it('unknown text', () => {
    const { container } = render(<ChiDisplay label="CHI No." value={null} />);
    expect(container.textContent).toBe('CHI No. Not Known');
  });
});

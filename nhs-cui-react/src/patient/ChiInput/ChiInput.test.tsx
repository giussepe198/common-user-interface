import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ChiInput } from './ChiInput';

afterEach(cleanup);

describe('ChiInput', () => {
  it('keeps digits only, including a leading zero, and reports them', () => {
    const onChange = vi.fn();
    render(<ChiInput onChange={onChange} />);
    const box = screen.getByLabelText('CHI number') as HTMLInputElement;
    fireEvent.change(box, { target: { value: '0607-23 0002' } });
    expect(onChange.mock.calls[onChange.mock.calls.length - 1][1]).toBe('0607230002');
    expect(box.value.replace(/\s/g, '')).toBe('0607230002');
  });
  it('accepts a Modulus 11 and a Modulus 10 number; a wrong check digit is an error on blur (G14 1.2)', () => {
    const validity = vi.fn();
    const { rerender } = render(<ChiInput value="0101011113" onValidityChange={validity} />);
    expect(validity).toHaveBeenLastCalledWith(true);
    rerender(<ChiInput value="0101201234" onValidityChange={validity} />);
    expect(validity).toHaveBeenLastCalledWith(true);
    rerender(<ChiInput value="0101011114" onValidityChange={validity} />);
    fireEvent.blur(screen.getByLabelText('CHI number'));
    expect(screen.getByRole('alert').textContent).toMatch(/not a valid CHI number/);
    expect(validity).toHaveBeenLastCalledWith(false);
  });
  it('an impossible date in the first six digits has its own message', () => {
    render(<ChiInput defaultValue="0113011113" />);
    fireEvent.blur(screen.getByLabelText('CHI number'));
    expect(screen.getByRole('alert').textContent).toMatch(/date of birth as DDMMYY/);
  });
  it('nine digits: says a leading 0 may be missing and does not pad', () => {
    render(<ChiInput defaultValue="607230002" />);
    const box = screen.getByLabelText('CHI number') as HTMLInputElement;
    fireEvent.blur(box);
    expect(screen.getByRole('alert').textContent).toMatch(/leading 0/);
    expect(box.value).toBe('607230002');
  });
  it('refuses a paste containing letters', () => {
    render(<ChiInput />);
    fireEvent.paste(screen.getByLabelText('CHI number'), { clipboardData: { getData: () => 'CHI0101011113' } });
    expect(screen.getAllByRole('status')[0].textContent).toMatch(/contains letters/);
  });
  it('required', () => {
    render(<ChiInput required />);
    fireEvent.blur(screen.getByLabelText(/CHI number/));
    expect(screen.getByRole('alert').textContent).toBe('Enter the CHI number');
  });
});

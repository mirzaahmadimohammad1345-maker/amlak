const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Latin digits → Persian digits, for strings that must not be grouped. */
export const toFaDigits = (input: string | number): string =>
  String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

/** Persian number formatting: Persian digits and the ٬ thousands separator. */
export const faNumber = (value: number, options?: Intl.NumberFormatOptions): string =>
  new Intl.NumberFormat('fa-IR', options).format(value);

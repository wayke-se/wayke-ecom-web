import { accessoryPrice } from './accessoryPrice';
import { initializeI18N } from './i18n';

const struck = (text: string) =>
  ` <span class="waykeecom-text waykeecom-text--tone-alt waykeecom-text--line-through">(${text})</span>`;

describe('accessoryPrice', () => {
  beforeAll(() => initializeI18N());

  it.each([
    ['only an ordinary price', 8900, undefined, '8 900 kr'],
    ['a sale price sent as null', 8900, null, '8 900 kr'],
    ['a lower sale price', 8900, 6900, `6 900 kr${struck('8&nbsp;900&nbsp;kr')}`],
    ['a sale price of 0', 8900, 0, `Gratis${struck('8&nbsp;900&nbsp;kr')}`],
    ['a sale price equal to the ordinary', 8900, 8900, '8 900 kr'],
    ['no price at all', 0, undefined, '0 kr'],
  ])('shows %s', (_, price, salePrice, expected) => {
    expect(accessoryPrice({ price, salePrice: salePrice as number | undefined })).toBe(expected);
  });
});

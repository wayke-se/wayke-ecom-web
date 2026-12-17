import i18next from '@i18n';
import { IAccessory } from '../sdk/orders/types';
import { prettyNumber } from './format';

/**
 * What the customer pays for an accessory, as HTML: the sale price when there is one, followed by
 * the ordinary price struck through when that is higher. A sale price of 0 means free.
 */
export const accessoryPrice = ({ price, salePrice }: Pick<IAccessory, 'price' | 'salePrice'>) => {
  const ordinary = prettyNumber(price, { postfix: 'kr' });
  if (salePrice === undefined || salePrice === null) return ordinary;

  const current =
    salePrice === 0 ? i18next.t('accessories.free') : prettyNumber(salePrice, { postfix: 'kr' });
  if (salePrice >= price) return current;

  // Non-breaking spaces: a narrow row wraps between the prices, not inside one.
  return `${current} <span class="waykeecom-text waykeecom-text--tone-alt waykeecom-text--line-through">(${ordinary.replace(/ /g, '&nbsp;')})</span>`;
};

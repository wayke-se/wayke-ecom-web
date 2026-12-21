import i18next from '@i18n';
import { prettyNumber } from '../Utils/format';

/** The trade-in's estimated value on a soft panel, with what it means under it. */
const Valuation = (value: number) => `
  <div class="waykeecom-valuation">
    <dl class="waykeecom-valuation__figure">
      <dt class="waykeecom-valuation__label">${i18next.t('tradeIn.estimatedValue')}</dt>
      <dd class="waykeecom-valuation__value">~ ${prettyNumber(value, { postfix: 'kr' })}</dd>
    </dl>
    <p class="waykeecom-valuation__note">
      <strong>${i18next.t('tradeIn.infoText')}</strong> ${i18next.t('tradeIn.infoDisclaimer')}
    </p>
  </div>
`;

export default Valuation;

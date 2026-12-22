import i18next from '@i18n';
import HtmlNode from '../../../Components/Extension/HtmlNode';
import { prettyNumber, prettyRate } from '../../../Utils/format';

interface LoanDetailsMonthlyCostProps {
  monthlyCost: number;
  effectiveInterest: number;
}

/**
 * The monthly cost and the effective rate side by side, in the same size and
 * weight: the rate may never be less prominent than the cost (2026:1011).
 */
class LoanDetailsMonthlyCost extends HtmlNode {
  private props: LoanDetailsMonthlyCostProps;

  constructor(element: HTMLElement | null | undefined, props: LoanDetailsMonthlyCostProps) {
    super(element);
    this.props = props;

    this.render();
  }

  update(props: LoanDetailsMonthlyCostProps) {
    this.props = props;
    this.render();
  }

  render() {
    const { monthlyCost, effectiveInterest } = this.props;
    this.node.innerHTML = `
      <dl class="waykeecom-loan-figures">
        <div class="waykeecom-loan-figures__item">
          <dt class="waykeecom-loan-figures__label">${i18next.t('loanDetailsMonthlyCost.monthlyCost')}</dt>
          <dd class="waykeecom-loan-figures__value">${prettyNumber(monthlyCost, {
            postfix: i18next.t('loanDetailsMonthlyCost.perMonth'),
          })}</dd>
        </div>
        <div class="waykeecom-loan-figures__item">
          <dt class="waykeecom-loan-figures__label">${i18next.t('creditTerms.effectiveInterest')}</dt>
          <dd class="waykeecom-loan-figures__value">${prettyRate(effectiveInterest)}</dd>
        </div>
      </dl>
    `;
  }
}

export default LoanDetailsMonthlyCost;

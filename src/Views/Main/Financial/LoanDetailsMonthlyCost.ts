import i18next from '@i18n';
import HtmlNode from '../../../Components/Extension/HtmlNode';
import KeyValueListItem from '../../../Templates/KeyValueListItem';
import { prettyNumber, prettyRate } from '../../../Utils/format';

interface LoanDetailsMonthlyCostProps {
  monthlyCost: number;
  effectiveInterest: number;
}

/** The monthly cost and the effective rate at the same size (2026:1011). */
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
      <ul class="waykeecom-key-value-list waykeecom-key-value-list--large-value">
        ${KeyValueListItem({
          key: i18next.t('loanDetailsMonthlyCost.monthlyCost'),
          value: prettyNumber(monthlyCost, {
            postfix: i18next.t('loanDetailsMonthlyCost.perMonth'),
          }),
        })}
        ${KeyValueListItem({
          key: i18next.t('creditTerms.effectiveInterest'),
          value: prettyRate(effectiveInterest),
        })}
      </ul>
    `;
  }
}

export default LoanDetailsMonthlyCost;

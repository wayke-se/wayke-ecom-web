import i18next from '@i18n';
import HtmlNode from '../../../Components/Extension/HtmlNode';
import { prettyNumber } from '../../../Utils/format';

interface LoanDetailsBasicProps {
  downPayment: number;
  creditAmount: number;
  downPaymentPercentage: number;
  creditAmountPercentage: number;
}

/** How the price splits between the down payment and the loan: a bar and its legend. */
class LoanDetailsBasic extends HtmlNode {
  private props: LoanDetailsBasicProps;

  constructor(element: HTMLElement | null | undefined, props: LoanDetailsBasicProps) {
    super(element);
    this.props = props;

    this.render();
  }

  update(props: LoanDetailsBasicProps) {
    this.props = props;
    this.render();
  }

  render() {
    const { downPayment, creditAmount, downPaymentPercentage, creditAmountPercentage } = this.props;
    this.node.innerHTML = `
      <div class="waykeecom-loan-split">
        <div class="waykeecom-loan-split__bar" aria-hidden="true">
          <span class="waykeecom-loan-split__part waykeecom-loan-split__part--down-payment"></span>
          <span class="waykeecom-loan-split__part waykeecom-loan-split__part--loan"></span>
        </div>
        <dl class="waykeecom-loan-split__legend">
          <div class="waykeecom-loan-split__entry">
            <dt class="waykeecom-loan-split__key">
              <span class="waykeecom-loan-split__swatch waykeecom-loan-split__swatch--down-payment" aria-hidden="true"></span>
              ${i18next.t('loanDetails.downPaymentShare', { percent: downPaymentPercentage })}
            </dt>
            <dd class="waykeecom-loan-split__value">${prettyNumber(downPayment, { postfix: 'kr' })}</dd>
          </div>
          <div class="waykeecom-loan-split__entry">
            <dt class="waykeecom-loan-split__key">
              <span class="waykeecom-loan-split__swatch waykeecom-loan-split__swatch--loan" aria-hidden="true"></span>
              ${i18next.t('loanDetails.loanShare', { percent: creditAmountPercentage })}
            </dt>
            <dd class="waykeecom-loan-split__value">${prettyNumber(creditAmount, { postfix: 'kr' })}</dd>
          </div>
        </dl>
      </div>
    `;

    // Set through the CSSOM rather than a style attribute, which a host's CSP may refuse
    const parts = this.node.querySelectorAll<HTMLElement>('.waykeecom-loan-split__part');
    parts[0]?.style.setProperty('flex-grow', `${downPaymentPercentage}`);
    parts[1]?.style.setProperty('flex-grow', `${creditAmountPercentage}`);
  }
}

export default LoanDetailsBasic;

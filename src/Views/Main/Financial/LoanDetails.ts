import i18next from '@i18n';
import { PaymentOption } from '../../../@types/OrderOptions';
import { PaymentLookup } from '../../../@types/PaymentLookup';
import PieChart from '../../../Components/Chart/PieChart';
import HtmlNode from '../../../Components/Extension/HtmlNode';
import { waykeImage } from '../../../Utils/cdn';
import {
  creditTermsOf,
  feeIncludedText,
  interestWithType,
  representativeExample,
} from './creditTerms';
import LoanDetailsBasic from './LoanDetailsBasic';
import LoanDetailsDetailed from './LoanDetailsDetailed';
import LoanDetailsMonthlyCost from './LoanDetailsMonthlyCost';

const LOAN_DETAILS_MONTHLY_COST_NODE = 'finance-details-monthly-cost';
const LOAN_DETAILS_PIE_CHART_NODE = 'finance-details-pie-chart-node';
const LOAN_DETAILS_BASIC_NODE = 'finance-details-basic';
const LOAN_DETAILS_DETAILED_NODE = 'finance-details-detailed';
const LOAN_DETAILS_CAPTION_NODE = 'finance-details-caption';

interface LoanDetailsProps {
  paymentLookupResponse: PaymentLookup;
  loan: PaymentOption;
  /** The dealer, named as the credit intermediary. */
  sellerName?: string;
}

class LoanDetails extends HtmlNode {
  private props: LoanDetailsProps;
  private contexts: {
    loanDetailsMontlyCost?: LoanDetailsMonthlyCost;
    pieChart?: PieChart;
    loanDetailsBasic?: LoanDetailsBasic;
    loanDetailsDetailed?: LoanDetailsDetailed;
  } = {};

  constructor(element: HTMLElement | null | undefined, props: LoanDetailsProps) {
    super(element);
    this.props = props;

    this.render();
  }

  private extractProps() {
    const { loan, paymentLookupResponse } = this.props;
    const { monthlyCost, totalCreditCost } = paymentLookupResponse.costs;
    const { interest, effectiveInterest } = paymentLookupResponse.interests;

    const downPayment = paymentLookupResponse.downPaymentSpec.current;
    const duration = paymentLookupResponse.durationSpec.current;
    const { administrationFee, setupFee } = paymentLookupResponse.fees;
    const creditAmount = paymentLookupResponse.creditAmount;

    const publicUrl = paymentLookupResponse.publicURL;

    const terms = creditTermsOf(paymentLookupResponse, loan.loanDetails);
    const example = representativeExample(paymentLookupResponse, terms, this.props.sellerName);
    const captions = [
      feeIncludedText(paymentLookupResponse),
      i18next.t('creditTerms.interestCaption', {
        interest: interestWithType(paymentLookupResponse, terms),
      }),
      i18next.t('loanDetails.disclaimerText'),
    ].filter(Boolean);

    const total = downPayment + creditAmount;
    const downPaymentPercentage = Math.round((downPayment / total) * 100);
    const creditAmountPercentage = Math.round((creditAmount / total) * 100);

    return {
      example,
      captions,
      duration,
      downPayment,
      administrationFee,
      setupFee,
      totalCreditCost,
      interest,
      effectiveInterest,
      creditAmount,
      total,
      publicUrl,
      monthlyCost,
      loanOrgName: loan.name,
      loanOrgLogo: waykeImage(loan.logo, { format: 'png' }),
      downPaymentPercentage,
      creditAmountPercentage,
    };
  }

  update(props: LoanDetailsProps) {
    this.props = props;

    const {
      example,
      captions,
      downPayment,
      monthlyCost,
      effectiveInterest,
      creditAmount,
      publicUrl,
      loanOrgName,
      downPaymentPercentage,
      creditAmountPercentage,
    } = this.extractProps();

    this.contexts.loanDetailsMontlyCost?.update({ monthlyCost, effectiveInterest });
    const captionNode = this.node.querySelector<HTMLElement>(`#${LOAN_DETAILS_CAPTION_NODE}`);
    if (captionNode) captionNode.innerHTML = captions.join('<br />');
    this.contexts.pieChart?.update({ percentage: creditAmountPercentage });
    this.contexts.loanDetailsBasic?.update({
      downPayment,
      creditAmount,
      downPaymentPercentage,
      creditAmountPercentage,
    });
    this.contexts.loanDetailsDetailed?.update({ example, publicUrl, loanOrgName });
  }

  render() {
    const {
      example,
      captions,
      downPayment,
      effectiveInterest,
      creditAmount,
      publicUrl,
      loanOrgName,
      loanOrgLogo,
      monthlyCost,
      downPaymentPercentage,
      creditAmountPercentage,
    } = this.extractProps();

    this.node.innerHTML = `
      <div class="waykeecom-stepper__break">
        <div class="waykeecom-shadow-box">
          <div class="waykeecom-stack waykeecom-stack--3">
            <div class="waykeecom-stack waykeecom-stack--1">
              <img src="${loanOrgLogo}" alt="${loanOrgName} logotyp" class="waykeecom-image waykeecom-image--loan-logo" />
            </div>
          </div>
          <div class="waykeecom-stack waykeecom-stack--3">
            <div class="waykeecom-stack waykeecom-stack--1" id="${LOAN_DETAILS_MONTHLY_COST_NODE}"></div>
            <div class="waykeecom-stack waykeecom-stack--1">
              <div class="waykeecom-disclaimer-text" id="${LOAN_DETAILS_CAPTION_NODE}">${captions.join('<br />')}</div>
            </div>
          </div>
          <div class="waykeecom-stack waykeecom-stack--3" id="${LOAN_DETAILS_PIE_CHART_NODE}"></div>
          <div class="waykeecom-stack waykeecom-stack--3">
            <div class="waykeecom-stack waykeecom-stack--2" id="${LOAN_DETAILS_BASIC_NODE}"></div>
            <div class="waykeecom-stack waykeecom-stack--2">
              <hr class="waykeecom-separator" />
            </div>
            <div class="waykeecom-stack waykeecom-stack--2" id="${LOAN_DETAILS_DETAILED_NODE}"></div>
          </div>
        </div>
      </div>
    `;

    this.contexts.loanDetailsMontlyCost = new LoanDetailsMonthlyCost(
      this.node.querySelector<HTMLElement>(`#${LOAN_DETAILS_MONTHLY_COST_NODE}`),
      {
        monthlyCost,
        effectiveInterest,
      }
    );

    this.contexts.pieChart = new PieChart(
      this.node.querySelector<HTMLElement>(`#${LOAN_DETAILS_PIE_CHART_NODE}`),
      {
        percentage: creditAmountPercentage,
      }
    );

    this.contexts.loanDetailsBasic = new LoanDetailsBasic(
      this.node.querySelector<HTMLElement>(`#${LOAN_DETAILS_BASIC_NODE}`),
      {
        downPayment,
        creditAmount,
        downPaymentPercentage,
        creditAmountPercentage,
      }
    );

    this.contexts.loanDetailsDetailed = new LoanDetailsDetailed(
      this.node.querySelector<HTMLElement>(`#${LOAN_DETAILS_DETAILED_NODE}`),
      { example, publicUrl, loanOrgName }
    );
  }
}

export default LoanDetails;

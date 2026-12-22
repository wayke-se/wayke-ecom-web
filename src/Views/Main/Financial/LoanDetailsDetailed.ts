import i18next from '@i18n';
import HtmlNode from '../../../Components/Extension/HtmlNode';
import KeyValueListItem, { KeyValueListItemProps } from '../../../Templates/KeyValueListItem';

interface LoanDetailsDetailedProps {
  example: KeyValueListItemProps[];
  publicUrl?: string;
  loanOrgName?: string;
}

/** The representative example, always shown: the law allows no "show details" (2026:1011). */
class LoanDetailsDetailed extends HtmlNode {
  private props: LoanDetailsDetailedProps;

  constructor(element: HTMLElement | null | undefined, props: LoanDetailsDetailedProps) {
    super(element);
    this.props = props;

    this.render();
  }

  update(props: LoanDetailsDetailedProps) {
    this.props = props;
    this.render();
  }

  render() {
    const { example, publicUrl, loanOrgName } = this.props;
    this.node.innerHTML = `
      <h4 class="waykeecom-loan-example__heading" id="waykeecom-loan-representative-example">${i18next.t('creditTerms.representativeExample')}</h4>
      <ul class="waykeecom-key-value-list waykeecom-key-value-list--columns" aria-labelledby="waykeecom-loan-representative-example">
        ${example.map((row) => KeyValueListItem(row)).join('')}
      </ul>
      <div class="waykeecom-loan-example__fine-print">
        <p>${i18next.t('loanDetails.disclaimerText1')}</p>
        <p>${i18next.t('loanDetails.disclaimerText2')}</p>
      </div>
      ${
        publicUrl
          ? `
            <a
              href="${publicUrl}"
              rel="noopener noreferrer"
              target="_blank"
              class="waykeecom-link waykeecom-loan-example__link"
            >${i18next.t('loanDetails.moreInfo', { loanOrgName })}<span class="waykeecom-sr-only"> (${i18next.t('glossary.opensInNewTab')})</span></a>
          `
          : ''
      }
    `;
  }
}

export default LoanDetailsDetailed;

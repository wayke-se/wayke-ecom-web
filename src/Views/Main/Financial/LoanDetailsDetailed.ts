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
      <div class="waykeecom-stack waykeecom-stack--2">
        <h4 class="waykeecom-heading waykeecom-heading--4">${i18next.t('creditTerms.representativeExample')}</h4>
      </div>
      <div class="waykeecom-stack waykeecom-stack--2">
        <ul class="waykeecom-key-value-list">
          ${example.map((row) => KeyValueListItem(row)).join('')}
        </ul>
      </div>
      <div class="waykeecom-stack waykeecom-stack--2">
        <div class="waykeecom-disclaimer-text">
          <div class="waykeecom-content waykeecom-content--inherit-size">
            <p class="waykeecom-content__p">${i18next.t('loanDetails.disclaimerText1')}</p>
            <p class="waykeecom-content__p">${i18next.t('loanDetails.disclaimerText2')}</p>
          </div>
        </div>
      </div>
      ${
        publicUrl
          ? `
            <div class="waykeecom-stack waykeecom-stack--2">
              <a
                href="${publicUrl}"
                title="${i18next.t('loanDetails.moreInfo', { loanOrgName })}"
                rel="noopener noreferrer"
                target="_blank"
                class="waykeecom-link"
              >
                ${i18next.t('loanDetails.moreInfo', { loanOrgName })}
              </a>
            </div>
          `
          : ''
      }
    `;
  }
}

export default LoanDetailsDetailed;

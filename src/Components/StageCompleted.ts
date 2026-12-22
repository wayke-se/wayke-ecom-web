import i18next from '@i18n';
import KeyValueListItem, { KeyValueListItemProps } from '../Templates/KeyValueListItem';
import HtmlNode from './Extension/HtmlNode';

interface StageCompletedProps {
  keyValueList: KeyValueListItemProps[];
  changeButtonTitle: string;
  onEdit?: () => void;
}

class StageCompleted extends HtmlNode {
  private props;

  constructor(element: HTMLDivElement, props: StageCompletedProps) {
    super(element, { htmlTag: 'div' });
    this.props = props;
    this.render();
  }

  render() {
    const { keyValueList, changeButtonTitle, onEdit } = this.props;
    this.node.innerHTML = `
      <div>
        <ul class="waykeecom-key-value-list">
          ${keyValueList
            .map((keyValue) =>
              KeyValueListItem({
                key: keyValue.key,
                image: keyValue.image,
                value: keyValue.value,
              })
            )
            .join('')}
        </ul>
      </div>
      ${
        onEdit
          ? `
          <div class="waykeecom-stepper__edit">
            <button type="button" aria-label="${changeButtonTitle}" class="waykeecom-link">${i18next.t('glossary.change')}</button>
          </div>
          `
          : ''
      }
    `;

    if (onEdit) {
      this.node.querySelector('button')?.addEventListener('click', () => onEdit());
    }
  }
}

export default StageCompleted;

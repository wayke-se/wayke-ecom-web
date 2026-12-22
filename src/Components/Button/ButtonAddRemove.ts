import i18next from '@i18n';
import Icon from '../../Templates/Icon';
import Loader from '../../Templates/Loader';
import HtmlNode from '../Extension/HtmlNode';

interface ButtonAddRemoveProps {
  readonly id?: string;
  disabled?: boolean;
  loading?: boolean;
  readonly selected?: boolean;
  readonly fullSize?: boolean;
  readonly onClick?: (e: Event) => void;
}

class ButtonAddRemove extends HtmlNode {
  private readonly props: ButtonAddRemoveProps;

  constructor(element: HTMLDivElement | null, props: ButtonAddRemoveProps) {
    super(element);
    this.props = props;
    this.render();
  }

  isDisabled() {
    return this.props.disabled;
  }

  disabled(disabled: boolean) {
    if (this.props.disabled !== disabled) {
      this.props.disabled = disabled;
      this.render();
    }
  }

  loading(loading: boolean) {
    if (this.props.loading !== loading) {
      this.props.loading = loading;
      this.props.disabled = loading;
      this.render();
    }
  }

  render() {
    const { id, disabled, loading, selected, fullSize, onClick } = this.props;

    const title = selected ? i18next.t('glossary.chosen') : i18next.t('glossary.add');

    const buttonClassName = [
      'waykeecom-button',
      fullSize ? 'waykeecom-button--full-width' : 'waykeecom-button--size-small',
    ];
    if (selected) {
      buttonClassName.push('waykeecom-button--success');
    } else {
      buttonClassName.push('waykeecom-button--primary');
    }

    const selectedIcon = Icon(selected ? 'check' : 'plus');

    this.node.innerHTML = `
      <button
        type="button"
        ${id ? `id="${id}"` : ''}
        title="${title}"
        ${disabled ? `disabled=""` : ''} 
        class="${buttonClassName.join(' ')}"
      >
        <span class="waykeecom-button__content">
          ${selectedIcon}
        </span>
        <span class="waykeecom-button__content">${title}</span>
        ${
          loading
            ? `<span class="waykeecom-button__content">${Loader({ type: 'inline' })}</div>`
            : ''
        }
      </button>
    `;
    if (onClick) {
      this.node.querySelector<HTMLButtonElement>('button')?.addEventListener('click', onClick);
    }
  }
}

export default ButtonAddRemove;

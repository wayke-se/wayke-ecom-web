import i18next from '@i18n';
import Icon from '../../Templates/Icon';
import HtmlNode from '../Extension/HtmlNode';

interface ArrowProps {
  direction: 'left' | 'right';
  hide?: boolean;
  onClick: () => void;
}

class Arrow extends HtmlNode {
  private props: ArrowProps;

  constructor(element: HTMLElement | null, props: ArrowProps) {
    super(element);
    this.props = props;
    this.render();
  }

  hide(hide: boolean) {
    if (this.props.hide !== hide) {
      this.props.hide = hide;
      this.render();
    }
  }

  private render() {
    if (this.props.hide) {
      this.node.innerHTML = '';
      return;
    }

    const { title, dataIcon } =
      this.props.direction === 'left'
        ? {
            title: i18next.t('glossary.showPreviousImage'),
            dataIcon: 'chevron-left' as const,
          }
        : {
            title: i18next.t('glossary.showNextImage'),
            dataIcon: 'chevron-right' as const,
          };

    this.node.innerHTML = `
      <button type="button" title="${title}" class="waykeecom-icon-button">
        ${Icon(dataIcon, { size: 20 })}
      </button>
    `;

    this.node
      .querySelector<HTMLUListElement>(`button`)
      ?.addEventListener('click', () => this.props.onClick());
  }
}

export default Arrow;

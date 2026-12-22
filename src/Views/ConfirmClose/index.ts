import i18next from '@i18n';
import Button from '../../Components/Button/Button';
import ButtonAlt from '../../Components/Button/ButtonAlt';
import HtmlNode from '../../Components/Extension/HtmlNode';
import Icon from '../../Templates/Icon';

const CONFIRM_CLOSE_NODE = 'confirm-close-node';
const ABORT_CLOSE_NODE = 'abort-close-node';

interface ConfirmCloseProps {
  readonly onConfirmClose: () => void;
  readonly onAbortClose: () => void;
}

class ConfirmClose extends HtmlNode {
  private readonly props: ConfirmCloseProps;
  constructor(element: HTMLElement, props: ConfirmCloseProps) {
    super(element);
    this.props = props;

    this.render();
  }

  render() {
    const { onConfirmClose, onAbortClose } = this.props;

    this.node.innerHTML = `
      <div class="waykeecom-stack waykeecom-stack--3">
        <div class="waykeecom-stack waykeecom-stack--2">
          <div class="waykeecom-hstack waykeecom-hstack--spacing-2 waykeecom-hstack--align-center">
            <div class="waykeecom-hstack__item" aria-hidden="true">
              <div class="waykeecom-icon-backdrop waykeecom-icon-backdrop--error">
                ${Icon('circle-alert')}
              </div>
            </div>
            <div class="waykeecom-hstack__item">
              <h3 class="waykeecom-heading waykeecom-heading--3 waykeecom-no-margin">${i18next.t('confirmClose.heading')}</h3>
            </div>
          </div>
        </div>
        <div class="waykeecom-stack waykeecom-stack--2">
          <div class="waykeecom-content">
            <p class="waykeecom-content__p">${i18next.t('confirmClose.message')}</p>
          </div>
        </div>
      </div>
      <div class="waykeecom-stack waykeecom-stack--3">
        <div class="waykeecom-stack waykeecom-stack--1" id="${ABORT_CLOSE_NODE}"></div>
        <div class="waykeecom-stack waykeecom-stack--1" id="${CONFIRM_CLOSE_NODE}"></div>
      </div>
    `;

    new Button(this.node.querySelector<HTMLDivElement>(`#${ABORT_CLOSE_NODE}`), {
      title: i18next.t('confirmClose.abortButton'),
      onClick: () => onAbortClose(),
    });

    new ButtonAlt(this.node.querySelector<HTMLDivElement>(`#${CONFIRM_CLOSE_NODE}`), {
      title: i18next.t('confirmClose.confirmButton'),
      onClick: () => onConfirmClose(),
    });
  }
}

export default ConfirmClose;
